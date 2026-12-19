import { useState } from 'react';
const states = ['Обычное', 'Фокус', 'Ошибка', 'Нет прав'];
export default function FieldLayers() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mode, setMode] = useState(0);
  const [angle, turn] = useState(18);
  const help = ['Укажите рабочую почту', 'Сюда можно ввести адрес', 'Добавьте домен после @', 'Изменить адрес может администратор'];
  return <section className="layer-demo not-prose" aria-label="Устройство поля ввода">
    <div className="lab-switch" role="group" aria-label="Состояние поля">
      {states.map((s,i)=><button key={s} onClick={()=>setMode(i)} aria-pressed={mode===i}>{s}</button>)}
    </div>
    <div className="layer-stage" data-dark={dark} data-mode={mode}>
      <button className="layer-object" aria-label={open?'Собрать поле':'Разобрать поле'} aria-expanded={open} onClick={()=>setOpen(!open)}
        style={{transform:open?'rotateX(22deg) rotateY('+angle+'deg)':'none'}}>
        <span className="layer-label">Электронная почта</span>
        <span className="layer-input">{mode===2?'anna@':'anna@example.ru'}{mode===1 && <b aria-hidden="true">│</b>}</span>
        <span className="layer-help">{help[mode]}</span>
      </button>
    </div>
    <div className="lab-switch">
      <button onClick={()=>setOpen(!open)} aria-pressed={open}>{open?'Собрать поле':'Разобрать по слоям'}</button>
      <button onClick={()=>setDark(!dark)} aria-pressed={dark}>Тёмная тема</button>
      {open && <label>Поворот <input type="range" min="-35" max="35" value={angle} onChange={e=>turn(Number(e.target.value))}/></label>}
    </div>
    <p aria-live="polite">{['Подпись, поле и пояснение можно менять по отдельности.','Рамка показывает, куда попадёт текст при вводе.','Рамка и пояснение меняются вместе. Введённый адрес остаётся в поле.','Адрес остаётся виден. Под ним указано, кто может его изменить.'][mode]}</p>
  </section>;
}
