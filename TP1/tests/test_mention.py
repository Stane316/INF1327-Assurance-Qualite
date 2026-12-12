import pytest

from gestnotes.notes import mention


@pytest.mark.parametrize(
    "moyenne, attendu",
    [
        (9.99, "Ajourné"),
        (10, "Passable"),
        (11.99, "Passable"),
        (12, "Assez bien"),
        (13.99, "Assez bien"),
        (14, "Bien"),
        (15.99, "Bien"),
        (16, "Très bien"),

        ],
)
def test_mention_selon_la_moyenne(moyenne, attendu):
    assert mention(moyenne) == attendu