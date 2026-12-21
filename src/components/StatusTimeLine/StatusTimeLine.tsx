import { Check, Info } from 'lucide-react'
import { stages, type StageView } from '../../lib/stages'
import styles from './StatusTimeLine.module.css'

type Props = {
  stageIndex: number
  view: StageView
  onSelectStage: (index: number) => void
}

export function StatusTimeLine({ stageIndex, view, onSelectStage }: Props) {
  return (
    <section className={`card ${styles.root}`} aria-labelledby="progress-title">
      <div className={styles.heading}>
        <h2 id="progress-title">Ход обработки заявки</h2>
        <div className={styles.demoNote}>
          <span className={styles.demoBadge}>Демо-режим</span>
          <span>Выберите этап, чтобы посмотреть состояние</span>
        </div>
      </div>
      <ol className={styles.timeline} aria-label="Этапы обработки заявки">
        {stages.map((stage, index) => (
          <li key={stage.title} className={`${styles.step} ${index < stageIndex ? styles.done : ''} ${index === stageIndex ? styles.current : ''}`}>
            <button type="button" className={styles.stepButton} onClick={() => onSelectStage(index)}
              aria-current={index === stageIndex ? 'step' : undefined}
              aria-label={`${stage.title}. ${index < stageIndex ? 'Пройденный этап' : index === stageIndex ? 'Текущий этап' : 'Будущий этап'}. Показать состояние`}>
              <span className={styles.dot}>
                {index < stageIndex ? <Check size={18} strokeWidth={3} /> : index === stageIndex ? <span className={styles.innerDot} /> : null}
              </span>
              <span className={styles.label}>{stage.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className={styles.notice} role="status" aria-live="polite">
        <Info size={22} aria-hidden="true" />
        <div><strong>{view.message}</strong><span>{view.action}</span></div>
      </div>
    </section>
  )
}
