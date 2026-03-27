export function birthdayMessage(name: string): string {
  return `Fala ${name}, tudo bem? Vi aqui que hoje é seu aniversário, parabéns! 🎉`;
}

export function purchaseAnniversaryMessage(name: string, years: number): string {
  const label = years === 1 ? "1 ano" : `${years} anos`;
  return `Fala ${name}, vi que seu carro já está com você há ${label}, já pensou em trocar?`;
}

export function followUpMessage(name: string): string {
  return `Fala ${name}, tudo bem? Passando pra ver como você está e se posso te ajudar em algo!`;
}
