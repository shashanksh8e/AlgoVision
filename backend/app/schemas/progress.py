from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field


class ProgressUpdate(BaseModel):
    algorithm_id: str
    progress_percent: int = Field(ge=0, le=100)
    completed: bool = False


class ProgressResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    algorithm_id: str
    progress_percent: int
    completed: bool
    updated_at: Optional[datetime] = None


class RecentViewResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    algorithm_id: str
    viewed_at: datetime


class DashboardStats(BaseModel):
    total_algorithms: int
    completed_count: int
    overall_progress: float
    progress_by_algorithm: List[ProgressResponse]
    recent_views: List[RecentViewResponse]
