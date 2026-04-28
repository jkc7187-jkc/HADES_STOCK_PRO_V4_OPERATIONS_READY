
import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Lock, Unlock, Crown, ShieldCheck, TrendingUp, Settings, Smartphone, Wallet, AlertTriangle } from 'lucide-react'
import './style.css'

const DEFAULT_PICKS = [
  { rank: 1, name: 'SK하이닉스', code: '000660', type: '핵심 대장', style: '스윙/장투', entry: '눌림목 분할', target: '+8~15%', stop: '-5%', score: 94, memo: 'AI/HBM 주도주. 시장 주도 섹터 확인 후 접근.' },
  { rank: 2, name: 'HD현대일렉트릭', code: '267260', type: '성장 추세', style: '스윙', entry: '5일선/10일선 지지', target: '+7~12%', stop: '-4%', score: 91, memo: '전력기기·변압기 수요 모멘텀.' },
  { rank: 3, name: '한미반도체', code: '042700', type: '공격 성장', style: '단타/스윙', entry: '거래량 동반 돌파', target: '+10~18%', stop: '-6%', score: 88, memo: '변동성 큼. 추격매수 금지.' },
  { rank: 4, name: '현대차', code: '005380', type: '안정 수익', style: '중장기', entry: '분할매수', target: '+5~10%', stop: '-4%', score: 84, memo: '실적 안정 + 주주환원 기대.' },
  { rank: 5, name: 'LS ELECTRIC', code: '010120', type: '전력망 수혜', style: '스윙', entry: '전고점 돌파 확인', target: '+8~14%', stop: '-5%', score: 83, memo: '전력 인프라 수혜주.' },
  { rank: 6, name: '두산에너빌리티', code: '034020', type: '이벤트형', style: '단타/스윙', entry: '뉴스 모멘텀 확인', target: '+7~15%', stop: '-6%', score: 80, memo: '원전·에너지 정책 뉴스 민감.' },
  { rank: 7, name: '삼성전자', code: '005930', type: '대형 방어', style: '장투', entry: '장기 분할', target: '+4~8%', stop: '-4%', score: 78, memo: '대형주 기준선 역할.' },
  { rank: 8, name: '기아', code: '000270', type: '실적 안정', style: '중장기', entry: '조정 시 분할', target: '+5~9%', stop: '-4%', score: 76, memo: '자동차 대표 실적주.' },
  { rank: 9, name: '에코프로비엠', code: '247540', type: '반등 관찰', style: '공격형', entry: '섹터 반등 확인', target: '+10~20%', stop: '-7%', score: 72, memo: '2차전지 변동성 관리 필수.' },
  { rank: 10, name: '네이처셀', code: '007390', type: '고위험 이벤트', style: '단타', entry: '소액/뉴스 확인', target: '+15% 이상', stop: '-8%', score: 68, memo: '바이오 이벤트형. 비중 제한.' },
]

function visibleCount(plan) {
  if (plan === 'VIP') return 10
  if (plan === 'PRO') return 10
  return 1
}

function App() {
  const [plan, setPlan] = useState('FREE')
  const [adminOpen, setAdminOpen] = useState(false)
  const [picks, setPicks] = useState(DEFAULT_PICKS)
  const [adminText, setAdminText] = useState(JSON.stringify(DEFAULT_PICKS, null, 2))

  const openCount = visibleCount(plan)
  const projectedRevenue = useMemo(() => {
    const free = 220, pro = 35, vip = 8
    return pro * 29000 + vip * 99000
  }, [])

  const applyAdminData = () => {
    try {
      const parsed = JSON.parse(adminText)
      if (!Array.isArray(parsed)) throw new Error('배열 형식이 아닙니다.')
      setPicks(parsed)
      alert('관리자 추천종목이 적용되었습니다.')
    } catch (e) {
      alert('JSON 형식 오류: ' + e.message)
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">HADES ENGINEERING · STOCK BUSINESS UNIT</p>
          <h1>HADES STOCK PRO V4</h1>
          <p className="subtitle">한국주식 추천 서비스 실전 운영판 · 모바일 PWA · 수익화 구조 · 관리자 입력형</p>
        </div>
        <div className="badge"><Crown size={18}/> V4 Operations Ready</div>
      </header>

      <section className="grid cards">
        <div className="card">
          <ShieldCheck/>
          <h3>오늘 운영상태</h3>
          <p>DEMO 추천 데이터 표시 중. 실제 API 연결 시 자동 갱신됩니다.</p>
        </div>
        <div className="card">
          <Wallet/>
          <h3>예상 월매출</h3>
          <p className="money">{projectedRevenue.toLocaleString()}원</p>
          <small>PRO 35명 + VIP 8명 가정</small>
        </div>
        <div className="card">
          <Smartphone/>
          <h3>모바일 배포</h3>
          <p>Vercel 배포 후 휴대폰 홈화면에 앱처럼 설치 가능.</p>
        </div>
      </section>

      <section className="panel">
        <div className="sectionHead">
          <div>
            <h2>회원 등급 테스트</h2>
            <p>FREE는 1종목, PRO/VIP는 TOP10을 확인하는 구조입니다.</p>
          </div>
          <div className="tabs">
            {['FREE','PRO','VIP'].map(x => (
              <button key={x} onClick={() => setPlan(x)} className={plan === x ? 'active' : ''}>{x}</button>
            ))}
          </div>
        </div>

        <div className="pricing">
          <div className={plan === 'FREE' ? 'price activePrice' : 'price'}><b>FREE</b><span>0원</span><small>하루 1종목 공개</small></div>
          <div className={plan === 'PRO' ? 'price activePrice' : 'price'}><b>PRO</b><span>월 29,000원</span><small>TOP10 + 매수구간</small></div>
          <div className={plan === 'VIP' ? 'price activePrice' : 'price'}><b>VIP</b><span>월 99,000원</span><small>집중종목 + 운영전략</small></div>
        </div>
      </section>

      <section className="panel">
        <div className="sectionHead">
          <div>
            <h2>2026년 5월 한국주식 황금주 TOP10</h2>
            <p>단타·스윙·장투를 분리해 운영하는 실전형 화면입니다.</p>
          </div>
          <button className="adminBtn" onClick={() => setAdminOpen(!adminOpen)}><Settings size={16}/> 관리자 입력</button>
        </div>

        <div className="list">
          {picks.map((p, idx) => {
            const locked = idx >= openCount
            return (
              <div className={locked ? 'pick locked' : 'pick'} key={p.code || idx}>
                <div className="rank">{p.rank}</div>
                <div className="pickBody">
                  <div className="pickTop">
                    <h3>{p.name} <span>{p.code}</span></h3>
                    <strong>{p.score}점</strong>
                  </div>
                  {locked ? (
                    <p className="lockText"><Lock size={15}/> PRO 이상 공개 · 추천사유/목표가/손절가 잠금</p>
                  ) : (
                    <div className="meta">
                      <span><Unlock size={14}/> {p.type}</span>
                      <span><TrendingUp size={14}/> {p.style}</span>
                      <span>매수: {p.entry}</span>
                      <span>목표: {p.target}</span>
                      <span>손절: {p.stop}</span>
                      <p>{p.memo}</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {adminOpen && (
        <section className="panel admin">
          <h2>관리자 추천종목 입력</h2>
          <p>아래 JSON을 수정한 뒤 적용하면 추천종목 화면이 바뀝니다. V5에서는 이 부분을 DB/로그인과 연결합니다.</p>
          <textarea value={adminText} onChange={e => setAdminText(e.target.value)} />
          <button onClick={applyAdminData}>추천종목 적용</button>
        </section>
      )}

      <section className="notice">
        <AlertTriangle size={18}/>
        <p>투자판단의 최종 책임은 이용자에게 있습니다. 본 앱은 정보 제공 및 학습용이며, 실제 매매 전 반드시 본인 검토가 필요합니다.</p>
      </section>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
