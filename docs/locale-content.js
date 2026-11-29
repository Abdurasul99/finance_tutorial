/* Shared financial abbreviations stay stable. Prose on calculation and quiz cards is localized. */
(() => {
  const L = (...translations) => translations;
  const lexicon = {
    '1 owner': L('1 owner','1 владелец','소유자 1명','1 ega'),
    'Business': L('Business','Предприятие','기업','Korxona'),
    'Personal liability': L('Personal liability','Личная ответственность','개인 책임','Shaxsiy javobgarlik'),
    'General partner': L('General partner','Полный партнёр','무한책임 조합원','To‘liq sherik'),
    'Limited partner': L('Limited partner','Ограниченный партнёр','유한책임 조합원','Cheklangan sherik'),
    'Owners': L('Owners','Владельцы','소유자','Egalar'),
    'Separate entity': L('Separate entity','Отдельное юридическое лицо','별도 법인','Alohida yuridik shaxs'),
    'Limited liability': L('Limited liability','Ограниченная ответственность','유한책임','Cheklangan javobgarlik'),
    'Investment': L('Investment','Инвестиции','투자','Investitsiya'),
    'Financing': L('Financing','Финансирование','자금조달','Moliyalashtirish'),
    'Working capital': L('Working capital','Оборотный капитал','운전자본','Aylanma kapital'),
    'Project': L('Project','Проект','프로젝트','Loyiha'),
    'Cash flows': L('Cash flows','Денежные потоки','현금흐름','Pul oqimlari'),
    'Equity value': L('Equity value','Стоимость собственного капитала','자기자본 가치','Xususiy kapital qiymati'),
    'Shareholders': L('Shareholders','Акционеры','주주','Aksiyadorlar'),
    'Manager': L('Manager','Руководитель','경영자','Rahbar'),
    'Incentives': L('Incentives','Стимулы','보상 유인','Rag‘batlar'),
    'Firm issues shares': L('Firm issues shares','Компания выпускает акции','기업이 신주를 발행','Firma aksiya chiqaradi'),
    'Investor A buys': L('Investor A buys','Инвестор A покупает акции','투자자 A가 매수','A investor aksiyalarni sotib oladi'),
    'A sells to B': L('A sells to B','A продаёт акции инвестору B','A가 B에게 매도','A aksiyalarni B ga sotadi'),
    'Assets = $100': L('Assets = $100','Активы = $100','자산 = $100','Aktivlar = $100'),
    'Liabilities = $70': L('Liabilities = $70','Обязательства = $70','부채 = $70','Majburiyatlar = $70'),
    'Equity = $100 − $70 = $30': L('Equity = $100 − $70 = $30','Собственный капитал = $100 − $70 = $30','자기자본 = $100 − $70 = $30','Xususiy kapital = $100 − $70 = $30'),
    'Dec 15: +$5,000 revenue': L('Dec 15: +$5,000 revenue','15 декабря: выручка +$5 000','12월 15일: 매출 +$5,000','15-dekabr: savdo tushumi +$5 000'),
    'Accounts receivable': L('Accounts receivable','Дебиторская задолженность','매출채권','Debitorlik qarzi'),
    'Feb 10: +$5,000 cash': L('Feb 10: +$5,000 cash','10 февраля: деньги +$5 000','2월 10일: 현금 +$5,000','10-fevral: pul +$5 000'),
    'Start with NI': L('Start with NI','Начни с чистой прибыли NI','순이익 NI부터 시작','Sof foyda NI dan boshlang'),
    'Operating: sales': L('Operating: sales','Операционная деятельность: продажи','영업활동: 판매 대금','Operatsion faoliyat: savdo'),
    'Investing: equipment': L('Investing: equipment','Инвестиционная деятельность: покупка оборудования','투자활동: 설비 구입','Investitsion faoliyat: uskuna xaridi'),
    'Financing: borrowing / dividends': L('Financing: borrowing / dividends','Финансовая деятельность: займы и дивиденды','재무활동: 차입과 배당','Moliyaviy faoliyat: qarz va dividend'),
    'Cash $3m + investments $2m': L('Cash $3m + investments $2m','Деньги $3 млн + вложения $2 млн','현금 $300만 + 단기투자 $200만','Pul $3 mln + qisqa sarmoya $2 mln'),
    '+ Receivables $10m': L('+ Receivables $10m','+ дебиторская задолженность $10 млн','+ 매출채권 $1,000만','+ debitorlik $10 mln'),
    'Inventory $15m outside numerator': L('Inventory $15m outside numerator','Запасы $15 млн исключаем из числителя','분자에서 재고 $1,500만 제외','Zaxira $15 mln suratga kirmaydi'),
    't = 1 year · CF₁ = $1,000': L('t = 1 year · CF₁ = $1,000','t = 1 год · CF₁ = $1 000','t = 1년 · CF₁ = $1,000','t = 1 yil · CF₁ = $1 000'),
    '$1,000 ÷ 1.04 = $961.54 today': L('$1,000 ÷ 1.04 = $961.54 today','$1 000 ÷ 1,04 = $961,54 сегодня','$1,000 ÷ 1.04 = 오늘 $961.54','$1 000 ÷ 1,04 = bugun $961,54'),
    'Give: 8 × $1,800 = $14,400': L('Give: 8 × $1,800 = $14,400','Отдаём: 8 × $1 800 = $14 400','주는 금액: 8 × $1,800 = $14,400','Beramiz: 8 × $1 800 = $14 400'),
    'Receive: 15 × $1,000 = $15,000': L('Receive: 15 × $1,000 = $15,000','Получаем: 15 × $1 000 = $15 000','받는 금액: 15 × $1,000 = $15,000','Olamiz: 15 × $1 000 = $15 000'),
    'Borrow $940 today': L('Borrow $940 today','Занять сегодня $940','오늘 $940 차입','Bugun $940 qarz oling'),
    'Buy bond for $940 · net $0 now': L('Buy bond for $940 · net $0 now','Купить облигацию за $940 · чистый поток сегодня $0','채권을 $940에 매입 · 오늘 순현금 $0','Obligatsiyani $940 ga oling · bugungi sof oqim $0'),
    'Receive $1,000 · repay $940 × 1.05 = $987': L('Receive $1,000 · repay $940 × 1.05 = $987','Получить $1 000 · вернуть $940 × 1,05 = $987','$1,000 수령 · $940 × 1.05 = $987 상환','$1 000 oling · $940 × 1,05 = $987 qaytaring'),
    'Risk-free payoff = $13': L('Risk-free payoff = $13','Безрисковая прибыль = $13','무위험 이익 = $13','Xavfsiz foyda = $13'),
    'Taxes = $30 × 25% = $7.50': L('Taxes = $30 × 25% = $7.50','Налог = $30 × 25% = $7,50','세금 = $30 × 25% = $7.50','Soliq = $30 × 25% = $7,50'),
    'General partnership': L('General partnership','Полное товарищество','합명회사','To‘liq shirkat'),
    'Limited partnership': L('Limited partnership','Товарищество с ограниченными партнёрами','합자회사','Kommandit shirkat'),
    'Sole proprietorship': L('Sole proprietorship','Индивидуальное предприятие','개인기업','Yakka tadbirkorlik'),
    LLC: L('LLC','Компания с ограниченной ответственностью (LLC)','유한책임회사 (LLC)','Mas’uliyati cheklangan kompaniya (LLC)'),
    'Capital budgeting': L('Capital budgeting','Оценка долгосрочных инвестиций','자본예산','Uzoq muddatli investitsiyalarni baholash'),
    'Capital structure': L('Capital structure','Структура капитала','자본구조','Kapital tuzilmasi'),
    'Secondary market': L('Secondary market','Вторичный рынок','유통시장','Ikkilamchi bozor'),
    'Accounting depreciation': L('Accounting depreciation','Бухгалтерская амортизация','회계 감가상각','Buxgalteriya amortizatsiyasi'),
    'Working capital management': L('Working capital management','Управление оборотным капиталом','운전자본 관리','Aylanma kapitalni boshqarish'),
    'Long-term bond valuation': L('Long-term bond valuation','Оценка долгосрочных облигаций','장기채 평가','Uzoq muddatli obligatsiyalarni baholash'),
    'Agency costs': L('Agency costs','Агентские издержки','대리인 비용','Agentlik xarajatlari'),
    'Primary issue': L('Primary issue','Первичное размещение','신규 발행','Birlamchi chiqarish'),
    Liquidity: L('Liquidity','Ликвидность','유동성','Likvidlik'),
    'Agency conflict': L('Agency conflict','Агентский конфликт','대리인 갈등','Agentlik ziddiyati'),
    Discounting: L('Discounting','Дисконтирование','할인','Diskontlash'),
    'Feb 10, 2026': L('Feb 10, 2026','10 февраля 2026 г.','2026년 2월 10일','2026-yil 10-fevral'),
    'Dec 15, 2025': L('Dec 15, 2025','15 декабря 2025 г.','2025년 12월 15일','2025-yil 15-dekabr'),
  };
  const formulas = {
    tax: L('Effective tax = 1 − (1 − t꜀)(1 − tₚ)','Эффективная ставка = 1 − (1 − t꜀)(1 − tₚ)','실효세율 = 1 − (1 − t꜀)(1 − tₚ)','Samarali stavka = 1 − (1 − t꜀)(1 − tₚ)'),
    balance: L('Assets = L + equity · NWC = CA − CL','Активы = L + собственный капитал · NWC = CA − CL','자산 = L + 자기자본 · NWC = CA − CL','Aktivlar = L + xususiy kapital · NWC = CA − CL'),
    book: L('Book equity = A − L · Market equity = P × N','Балансовый капитал = A − L · Рыночный капитал = P × N','장부 자기자본 = A − L · 시장 자기자본 = P × N','Balans kapitali = A − L · Bozor kapitali = P × N'),
    cap: L('Market cap = P × N · M/B = market equity ÷ book equity','Капитализация = P × N · M/B = рыночный капитал ÷ балансовый капитал','시가총액 = P × N · M/B = 시장 자기자본 ÷ 장부 자기자본','Bozor kapitali = P × N · M/B = bozor kapitali ÷ balans kapitali'),
    ocf: L('CFO = NI + D&A − ΔAR − ΔInventory + ΔAP (simplified)','CFO = NI + D&A − ΔAR − ΔInventory + ΔAP (упрощённо)','CFO = NI + D&A − ΔAR − ΔInventory + ΔAP (간이식)','CFO = NI + D&A − ΔAR − ΔInventory + ΔAP (soddalashtirilgan)'),
    quick: L('Quick ratio = (CA − Inventory) ÷ CL','Быстрая ликвидность = (CA − Inventory) ÷ CL','당좌비율 = (CA − Inventory) ÷ CL','Tez likvidlik = (CA − Inventory) ÷ CL'),
    npv: L('NPV = PV − I₀','NPV = PV − I₀','NPV = PV − I₀','NPV = PV − I₀'),
    trade: L('Net value = value received − value surrendered','Чистая выгода = стоимость полученного − стоимость отданного','순가치 = 받는 가치 − 내주는 가치','Sof qiymat = olingan qiymat − berilgan qiymat'),
    arbitrage: L('Fair price = CF₁ ÷ (1 + r)','Справедливая цена = CF₁ ÷ (1 + r)','공정 가격 = CF₁ ÷ (1 + r)','Adolatli narx = CF₁ ÷ (1 + r)'),
    payback: L('Payback period = Y + U ÷ Cₙₑₓₜ','Срок окупаемости = Y + U ÷ Cₙₑₓₜ','회수기간 = Y + U ÷ Cₙₑₓₜ','Qoplanish muddati = Y + U ÷ Cₙₑₓₜ'),
  };

  const glossary = window.FINANCE_SYMBOLS;
  Object.assign(glossary.glossary, {
    Inventory: L('Inventory included in current assets','Запасы в составе оборотных активов','유동자산에 포함된 재고자산','Joriy aktivlardagi zaxiralar'),
    EBT: L('Earnings before taxes','Прибыль до налогообложения','세전이익','Soliqdan oldingi foyda'),
    'D₀': L('Dividend just paid','Последний уже выплаченный дивиденд','방금 지급한 배당','Hozirgina to‘langan dividend'),
    'I₀': L('Initial investment paid today','Начальные вложения, которые платят сегодня','오늘 지불하는 초기 투자액','Bugun to‘lanadigan boshlang‘ich investitsiya'),
  });
  glossary.topics.quick.push('Inventory');
  glossary.topics.income.push('EBT');
  glossary.topics.npv.push('I₀','CF₁');
  glossary.topics['stock-growth'].push('D₀');
  glossary.topics['project-timeline'].push('t (time)');
  glossary.topics['multiple-pv'].push('CF₁');
  glossary.topics.pv.push('t (time)');
  for (const row of [...window.FINANCE_TOPICS,...window.FINANCE_FINAL.topics]) {
    const [id,,,,,steps] = row;
    if (formulas[id]) row[6] = formulas[id];
    for (const step of steps) if (typeof step[1] === 'string' && Object.hasOwn(lexicon,step[1])) step[1]=lexicon[step[1]];
  }
  for (const item of [...window.FINANCE_QUIZ,...window.FINANCE_FINAL.questions]) {
    item.choices = item.choices.map(choice=> typeof choice === 'string' && Object.hasOwn(lexicon,choice) ? lexicon[choice] : choice);
  }
  window.FINANCE_REFERENCES = L(
    { chapter:'ch.', page:'p.', pages:'pp.', example:'Ex.', quiz:'quiz Q' },
    { chapter:'гл.', page:'с.', pages:'с.', example:'пример', quiz:'квиз №' },
    { chapter:'장', page:'쪽', pages:'쪽', example:'예제', quiz:'퀴즈 문항 ' },
    { chapter:'bob', page:'bet', pages:'bet', example:'misol', quiz:'kviz №' },
  );
  window.FINANCE_NUMERIC = L(
    { group:',', decimal:'.', million:'m' },
    { group:'\u202f', decimal:',', million:' млн' },
    { group:',', decimal:'.', million:'백만' },
    { group:'\u202f', decimal:',', million:' mln' },
  );
})();
