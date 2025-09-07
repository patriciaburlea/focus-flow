import styles from "./TrackedList.module.css";

interface WindowActivity {
  id: string;
  name: string;
  timeSpent: number;
  isActive: boolean;
  lastActive: string;
}

interface WindowListProps {
  activities: WindowActivity[];
}

export default function TrackedList({ activities }: WindowListProps) {
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m`;
  };

  const totalTimeToday = activities.reduce(
    (total, window) => total + window.timeSpent,
    0
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Window Activity</h2>
        <p className={styles.subtitle}>Applications you've been using</p>
      </div>

      <div className={styles.summary}>
        <h3 className={styles.summaryTitle}>Today's Summary</h3>
        <div className={styles.summaryTime}>
          {formatDuration(totalTimeToday)}
        </div>
        <div className={styles.summaryLabel}>Total productive time</div>
      </div>

      <div className={styles.list}>
        {activities.map((window) => (
          <div key={window.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <div className={styles.itemInfo}>
                {window.isActive && (
                  <div className={styles.activeIndicator}></div>
                )}
                <span className={styles.itemName}>{window.name}</span>
              </div>
              <span className={styles.itemTime}>
                {formatDuration(window.timeSpent)}
              </span>
            </div>
            <div className={styles.itemLastActive}>{window.lastActive}</div>
          </div>
        ))}
      </div>

      <div className={styles.productivity}>
        <div className={styles.productivityLabel}>Productivity Score</div>
        <div className={styles.productivityBar}>
          <div className={styles.productivityProgress}></div>
        </div>
        <span className={styles.productivityScore}>78%</span>
      </div>
    </div>
  );
}
