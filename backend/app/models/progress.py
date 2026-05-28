from datetime import datetime

from sqlalchemy import String, Integer, Boolean, DateTime, ForeignKey, func, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base

ALGORITHM_IDS = [
    "bubble-sort",
    "merge-sort",
    "quick-sort",
    "selection-sort",
    "insertion-sort",
    "binary-search",
    "linear-search",
    "bfs",
    "dfs",
    "dijkstra",
]


class AlgorithmProgress(Base):
    __tablename__ = "algorithm_progress"
    __table_args__ = (UniqueConstraint("user_id", "algorithm_id", name="uq_user_algorithm"),)

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    algorithm_id: Mapped[str] = mapped_column(String(50), index=True)
    progress_percent: Mapped[int] = mapped_column(Integer, default=0)
    completed: Mapped[bool] = mapped_column(Boolean, default=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    user = relationship("User", back_populates="progress_records")


class RecentView(Base):
    __tablename__ = "recent_views"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    algorithm_id: Mapped[str] = mapped_column(String(50), index=True)
    viewed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="recent_views")
