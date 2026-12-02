export function useFormatCurrency() {
  const formatEtb = (amount: number | null | undefined): string => {
    if (amount === null || amount === undefined) {
      return 'Upon Inquiry'
    }

    const formatted = new Intl.NumberFormat('en-ET', {
      maximumFractionDigits: 0,
    }).format(amount)

    return `${formatted} ETB`
  }

  return {
    formatEtb,
  }
}
