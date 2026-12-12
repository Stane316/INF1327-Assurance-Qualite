#Fixtures
import pytest
from gestnotes.ue import EC, UE
@pytest.fixture
def ue_maths():
    #UE de maths (6 crédits) : (12 x2 + 14 x1) / 3 = 12,67.
    return UE("MAT101", 6, [EC("Algèbre", 2, 12), EC("Analyse", 1, 14)])
@pytest.fixture
def ue_info():
    #UE d'informatique (4 crédits) : (15 + 9) / 2 = 12.
    return UE("INF101", 4, [EC("Python", 1, 15), EC("Réseaux", 1, 9)])
@pytest.fixture
def faire_ue():
    #Fabrique d'UE : faire_ue("A", 6, (note, coef), (note, coef), ...).
    def _faire(code, credits, *couples):
        ecs = [EC(f"ec{i}", coef, note)
               for i, (note, coef) in enumerate(couples)]
        return UE(code, credits, ecs)
    return _faire