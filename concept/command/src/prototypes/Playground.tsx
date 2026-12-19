import { lazy, Suspense, useState } from 'react';
import { withBase } from '@/lib/utils';
const demos = [
  { title: 'Путевой лист', slug: 'taxi-epl', demo: lazy(() => import('./EplDriverStates')), task: 'Запросите путевой лист. Сравните, что в этот момент видят водитель и менеджер.' },
  { title: 'Подбор финдиректора', slug: 'selection', demo: lazy(() => import('./SelectionPrototype')), task: 'Создайте подборку, добавьте двух кандидатов и проверьте список перед отправкой.' },
  { title: 'Встречи и задачи', slug: 'erp-meetings', demo: lazy(() => import('./MeetingsPrototype')), task: 'Откройте встречу и переставьте пункты чек-листа. Попробуйте сделать то же на телефоне.' },
];
export default function Playground() {
  const [index, select] = useState(0);
  const {demo: Demo, task, slug} = demos[index];
  return <div>
    <div className="lab-switch" role="group" aria-label="Выберите прототип">
      {demos.map(({title}, i) => <button key={title} aria-pressed={i===index} onClick={()=>select(i)}>{title}</button>)}
    </div>
    <div className="lab-instructions"><p>{task}</p><a href={withBase('/command/cases/'+slug)}>Читать кейс ↗</a></div>
    <div className="lab-board">
      <Suspense fallback={<p role="status">Загружаем прототип…</p>}><Demo key={slug}/></Suspense>
    </div>
  </div>;
}
