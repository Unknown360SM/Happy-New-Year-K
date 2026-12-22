// Editable card copy, target timestamp, palette, and audio settings
export const CONFIG = {
  targetDate: new Date(2027, 0, 1, 0, 0, 0).getTime(),
  showPreviewButton: false, // Set to false before sharing the final link

  countdown: {
    subtitle: "Cuenta regresiva",
    title: "Falta poquito, Karla",
    titleEmoji: "", // Optional emoji rendered in native color
    intro: "Cuando el reloj marque las 12, esta carta tiene un detalle especial esperando por ti."
  },

  celebration: {
    subtitle: "Año Nuevo 2027",
    title: "¡Feliz Año Nuevo, Karla!",
    message: `Quería empezar este año deseándote lo más bonito del mundo: mucha salud, calma, sonrisas sinceras y que cada meta que te propongas se vaya cumpliendo.

Gracias por ser una persona tan maravillosa e increíble. Ojalá este 2027 te traiga todo lo bueno del mundo, mucha alegría y éxito, y que pronto podamos vernos para saludarte personalmente.`,
    signatureLabel: "Con mucho cariño,",
    signature: "Steven",
    tapNote: "Toca cualquier parte de la pantalla para lanzar más fuegos artificiales"
  },

  fireworks: {
    colors: ["#c99e76", "#d97757", "#c45b78", "#b07aa1", "#d4a017", "#a86f4c"],
    autoIntervalFrames: 42
  },

  audio: {
    fireworkSrc: "./assets/firework.mp3",
    volume: 0.45,
    tickSrc: "./assets/tick.mp3",
    tickVolume: 0.35
  }
};