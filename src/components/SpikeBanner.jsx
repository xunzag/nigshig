export default function SpikeBanner({ message, sub }) {
  return (
    <div className="spike-banner" aria-hidden="true">
      <div className="spike-banner-inner">
        <div className="spike-icon-wrap">⬡</div>
        <div className="spike-text">
          <div className="spike-main">{message}</div>
          {sub && <div className="spike-sub">{sub}</div>}
        </div>
        <div className="spike-timer-wrap">
          <div className="spike-timer">0:35</div>
          <div className="spike-timer-bar">
            <div className="spike-timer-fill" />
          </div>
        </div>
      </div>
    </div>
  )
}
