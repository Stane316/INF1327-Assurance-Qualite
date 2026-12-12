"""Calcul de la note retenue après rattrapage (règle R9)."""


def note_apres_rattrapage(note_s1, note_r=None):
    """Conserve la note initiale ou retient la meilleure note disponible."""
    if note_s1 >= 10:
        raise ValueError("La session 1 doit être inférieure à 10")
    if note_r is None:
        return note_s1
    return max(note_s1, note_r)
