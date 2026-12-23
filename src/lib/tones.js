export const tones = ['neutral', 'primary', 'success', 'warning', 'danger', 'info'];

export const toneProp = { type: String, default: 'neutral', validator: (value) => tones.includes(value) };

export const toneIcons = { neutral: 'info', primary: 'info', success: 'success', warning: 'warning', danger: 'error', info: 'info' };
