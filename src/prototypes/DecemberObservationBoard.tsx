import { useMemo, useState } from 'react';
import records from './december-observations.json';
import './december-observations.css';

// Content: the 51 anonymized cards from the supplied December UX-test report.
// Participant identifiers are replaced, internal references and links omitted.
const kinds = [
  { id: 'good', label: 'Хорошо', total: 17 },
  { id: 'bad', label: 'Плохо', total: 18 },
  { id: 'offer', label: 'Предложила', total: 16 },
] as const;
const topics = [...new Set(records.map(r => r.theme))];
// Balanced examples: 2 positive, 2 difficulties, 2 proposals.
const sampleIds = [2, 11, 23, 41, 42, 37];

export default function DecemberObservationBoard() {
  const [kind, setKind] = useState('');
  const [person, setPerson] = useState('');
  const [theme, setTheme] = useState('');
  const [expanded, setExpanded] = useState(false);
  const filtered = useMemo(() => records.filter(r=> (!kind || r.kind===kind) && (!person || r.person===person) && (!theme || r.theme===theme)),[kind,person,theme]);
  const active = !!(kind || person || theme);
  const visible = expanded || active ? filtered : sampleIds.map(id=>records.find(r=>r.id===id)!).filter(Boolean);
  return <section className="dec-board" aria-label="Карточки наблюдений из декабрьского отчёта">
    <div role="group" aria-label="Метка карточки" className="dec-filters">
      <button aria-pressed={!kind} type="button" className="dec-chip" onClick={()=>setKind('')}>Все · {records.length}</button>
      {kinds.map(k=><button key={k.id} aria-pressed={kind===k.id} type="button" className="dec-chip" onClick={()=>setKind(kind===k.id?'':k.id)}><span className={'dec-dot '+k.id} aria-hidden="true"/>{k.label} · {k.total}</button>)}
    </div>
    <div className="dec-selects">
      <label>Участница<select value={person} onChange={e=>setPerson(e.target.value)}><option value="">Все участницы</option>{['У1','У2','У3','У4'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Тема<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="">Все темы</option>{topics.map(x=><option key={x}>{x}</option>)}</select></label>
    </div>
    <div className="dec-summary"><span role="status">{active||expanded ? `Найдено: ${filtered.length} из 51` : '6 примеров из 51 карточки'}</span>{active && <button className="dec-reset" type="button" onClick={()=>{setKind('');setTheme('');setPerson('');setExpanded(false)}}>Сбросить фильтры</button>}</div>
    {visible.length ? <div className="dec-grid">{visible.map(r=>{
      const k=kinds.find(k=>k.id===r.kind)!;
      return <article className={'dec-card '+r.kind} key={r.id}>
        <p className="dec-meta"><span className="dec-kind">{k.label}</span><span>{r.person}</span></p>
        <p className="dec-theme">{r.theme}</p>
        <p className="dec-quote">{r.text}</p>
        <details className="dec-source"><summary>Источник наблюдения</summary><p>{r.source}</p></details>
      </article>
    })}</div>:<p className="dec-empty">Нет карточек с такими параметрами. Попробуйте изменить фильтры.</p>}
    {!active && <button className="dec-more" type="button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Свернуть до шести примеров':'Показать все 51 карточку'}</button>}
    <p className="dec-footnote">Тексты и цветовые метки из отчёта. Имена заменены на У1–У4, внутренние идентификаторы и ссылки удалены. Раскройте источник, чтобы увидеть тип записи, таймкод или строки расшифровки.</p>
  </section>;
}
