
"""create matkul table

Revision ID: dd5a47a6d00c
Revises:
Create Date: 2026-12-09

"""
from typing import Sequence, Union

from alembic import op

# revision identifiers, used by Alembic.
revision: str = 'dd5a47a6d00c'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Baseline untuk tabel matkul yang sudah tersedia."""
    pass


def downgrade() -> None:
    """Tidak menghapus tabel yang sudah ada."""
    pass
