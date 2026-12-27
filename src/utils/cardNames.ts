export function cardNamesFrom(
  cards: { cardName?: string }[],
  commitments: { card?: string }[] = []
): string[] {
  const names = new Set<string>()

  for (const card of cards) {
    if (card.cardName) names.add(card.cardName)
  }

  for (const commitment of commitments) {
    if (commitment.card) names.add(commitment.card)
  }

  return [...names].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}
