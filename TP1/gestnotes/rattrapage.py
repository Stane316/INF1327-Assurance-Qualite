"""Calcul de la note retenue après rattrapage (règle R9)."""


def _verifier_note(note):
    """Applique les bornes et types numériques de la règle R1."""
    if isinstance(note, bool) or not isinstance(note, (int, float)):
        raise ValueError("Une note doit être un nombre")
    if not 0 <= note <= 20:
        raise ValueError("La note doit être comprise entre 0 et 20")


def note_apres_rattrapage(note_s1, note_r=None):
    """Conserve la note initiale ou retient la meilleure note disponible."""
    _verifier_note(note_s1)
    if note_s1 >= 10:
        raise ValueError("La session 1 doit être inférieure à 10")
    if note_r is None:
        return note_s1
    _verifier_note(note_r)
    return max(note_s1, note_r)
