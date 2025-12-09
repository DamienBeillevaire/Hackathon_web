
import { Controller } from '@hotwired/stimulus';
// data-controller="card-hover"
export default class extends Controller {
    static values = { tilt: { type: Number, default: 8 }, scale: { type: Number, default: 1.02 } }
    connect() {
        this.onMove = this.onMove.bind(this);
        this.onLeave = this.onLeave.bind(this);
        this.element.addEventListener('mousemove', this.onMove);
        this.element.addEventListener('mouseleave', this.onLeave);
        this.element.style.transition = 'transform 180ms ease, box-shadow 180ms ease';
    }
    disconnect() {
        this.element.removeEventListener('mousemove', this.onMove);
        this.element.removeEventListener('mouseleave', this.onLeave);
    }
    onMove(e) {
        const rect = this.element.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const rotateX = this.tiltValue * (-dy);
        const rotateY = this.tiltValue * dx;
        this.element.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${this.scaleValue})`;
        this.element.style.boxShadow = '0 12px 30px rgba(0,0,0,.35)';
    }
    onLeave() {
        this.element.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        this.element.style.boxShadow = '0 8px 18px rgba(0,0,0,.25)';
    }
}
