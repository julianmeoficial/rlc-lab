/**
 * Helpers de generación de strings LaTeX para el simulador RLC.
 */

/**
 * Formatea un número físico en notación científica LaTeX si es muy grande o pequeño.
 *
 * @param value    - Valor numérico
 * @param decimals - Cifras decimales (default: 4)
 * @returns String LaTeX formateado
 */
export function formatLatexNumber(value: number, decimals = 4): string {
    if (value === 0) return "0";
    const absVal = Math.abs(value);
  
    if (absVal >= 1e-3 && absVal < 1e5) {
      return parseFloat(value.toFixed(decimals)).toString();
    }
  
    const exp = Math.floor(Math.log10(absVal));
    const mantissa = value / 10 ** exp;
    return `${mantissa.toFixed(2)} \\times 10^{${exp}}`;
  }
  
  /**
   * Genera el string LaTeX del régimen de amortiguamiento con su discriminante.
   *
   * @param alpha  - Coeficiente de amortiguamiento
   * @param omega0 - Frecuencia natural
   * @returns String LaTeX descriptivo
   */
  export function formatDampingLatex(alpha: number, omega0: number): string {
    const delta = alpha ** 2 - omega0 ** 2;
    const sign = delta > 0 ? ">" : delta < 0 ? "<" : "=";
    return `\\alpha^2 - \\omega_0^2 = ${formatLatexNumber(delta)} ${sign} 0`;
  }
  
  /**
   * Wrap de un string LaTeX en delimitadores de ecuación en línea.
   */
  export function inlineMath(latex: string): string {
    return `\\(${latex}\\)`;
  }
  
  /**
   * Wrap de un string LaTeX en delimitadores de ecuación en bloque.
   */
  export function blockMath(latex: string): string {
    return `\\[${latex}\\]`;
  }