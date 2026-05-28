from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import get_current_user
from app.models import User, AlgorithmProgress, RecentView
from app.models.progress import ALGORITHM_IDS
from app.schemas.progress import DashboardStats, ProgressResponse, ProgressUpdate, RecentViewResponse

router = APIRouter(prefix="/api/progress", tags=["progress"])


def _validate_algorithm(algorithm_id: str):
    if algorithm_id not in ALGORITHM_IDS:
        raise HTTPException(status_code=400, detail=f"Unknown algorithm: {algorithm_id}")


@router.get("/dashboard", response_model=DashboardStats)
def dashboard(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    records = (
        db.query(AlgorithmProgress)
        .filter(AlgorithmProgress.user_id == current_user.id)
        .all()
    )
    by_id = {r.algorithm_id: r for r in records}
    progress_list = []
    total_percent = 0
    completed_count = 0
    for aid in ALGORITHM_IDS:
        rec = by_id.get(aid)
        if rec:
            progress_list.append(
                ProgressResponse(
                    algorithm_id=rec.algorithm_id,
                    progress_percent=rec.progress_percent,
                    completed=rec.completed,
                    updated_at=rec.updated_at,
                )
            )
            total_percent += rec.progress_percent
            if rec.completed:
                completed_count += 1
        else:
            progress_list.append(
                ProgressResponse(
                    algorithm_id=aid,
                    progress_percent=0,
                    completed=False,
                    updated_at=None,
                )
            )

    recent = (
        db.query(RecentView)
        .filter(RecentView.user_id == current_user.id)
        .order_by(RecentView.viewed_at.desc())
        .limit(5)
        .all()
    )

    return DashboardStats(
        total_algorithms=len(ALGORITHM_IDS),
        completed_count=completed_count,
        overall_progress=round(total_percent / len(ALGORITHM_IDS), 1),
        progress_by_algorithm=progress_list,
        recent_views=[
            RecentViewResponse(algorithm_id=r.algorithm_id, viewed_at=r.viewed_at) for r in recent
        ],
    )


@router.put("", response_model=ProgressResponse)
def update_progress(
    payload: ProgressUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    _validate_algorithm(payload.algorithm_id)
    rec = (
        db.query(AlgorithmProgress)
        .filter(
            AlgorithmProgress.user_id == current_user.id,
            AlgorithmProgress.algorithm_id == payload.algorithm_id,
        )
        .first()
    )
    if not rec:
        rec = AlgorithmProgress(
            user_id=current_user.id,
            algorithm_id=payload.algorithm_id,
        )
        db.add(rec)

    rec.progress_percent = max(rec.progress_percent, payload.progress_percent)
    if payload.completed:
        rec.completed = True
        rec.progress_percent = 100
    db.commit()
    db.refresh(rec)
    return ProgressResponse(
        algorithm_id=rec.algorithm_id,
        progress_percent=rec.progress_percent,
        completed=rec.completed,
        updated_at=rec.updated_at,
    )


@router.post("/view/{algorithm_id}")
def record_view(
    algorithm_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    _validate_algorithm(algorithm_id)
    db.query(RecentView).filter(
        RecentView.user_id == current_user.id,
        RecentView.algorithm_id == algorithm_id,
    ).delete()
    db.add(RecentView(user_id=current_user.id, algorithm_id=algorithm_id))
    db.commit()
    return {"ok": True}
