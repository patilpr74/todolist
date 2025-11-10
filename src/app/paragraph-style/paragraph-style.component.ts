import { Component } from '@angular/core';

@Component({
  selector: 'app-paragraph-style',
  templateUrl: './paragraph-style.component.html',
  styleUrls: ['./paragraph-style.component.scss']
})
export class ParagraphStyleComponent {
  // 📝 Paragraph text
  paragraphText = 'This is a sample paragraph that can be styled dynamically using Angular property binding!';

  // 🧱 Style controls
  borderStyle = 'solid';
  borderWidth = 5;
  borderRadius = 5;
  fontSize = 16;
  padding = 15;

  textColor = '#000000';
  backgroundColor = '#ffffff';
  borderColor = '#000000';

  // ☀️ Shadow effects
  enableShadow = false;
  shadowColor = '#000000';
  hOffset = 0;
  vOffset = 0;
  blur = 10;
  spread = 0;
  inset = false;

  // 🟣 Outline effects
  enableOutline = false;
  outlineWidth = 2;
  outlineStyle = 'solid';
  outlineColor = '#000000';
  outlineOffset = 0;

  // 🌈 Preset styles
  applyPreset(style: string) {
    if (style === 'modern') {
      this.textColor = '#ffffff';
      this.backgroundColor = '#3498db';
      this.borderColor = '#2980b9';
      this.fontSize = 18;
    } else if (style === 'classic') {
      this.textColor = '#000000';
      this.backgroundColor = '#ffffff';
      this.borderColor = '#000000';
      this.fontSize = 16;
    } else if (style === 'vibrant') {
      this.textColor = '#ffffff';
      this.backgroundColor = '#2ecc71';
      this.borderColor = '#27ae60';
      this.fontSize = 20;
    }
  }

  // 💅 Final style object for paragraph
  get paragraphStyle() {
    let style: any = {
      'color': this.textColor,
      'background': this.backgroundColor,
      'border': `${this.borderWidth}px ${this.borderStyle} ${this.borderColor}`,
      'border-radius': `${this.borderRadius}px`,
      'font-size': `${this.fontSize}px`,
      'padding': `${this.padding}px`
    };

    if (this.enableShadow) {
      style['box-shadow'] = `${this.inset ? 'inset ' : ''}${this.hOffset}px ${this.vOffset}px ${this.blur}px ${this.spread}px ${this.shadowColor}`;
    }

    if (this.enableOutline) {
      style['outline'] = `${this.outlineWidth}px ${this.outlineStyle} ${this.outlineColor}`;
      style['outline-offset'] = `${this.outlineOffset}px`;
    }

    return style;
  }
}
