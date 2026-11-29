/* Visible photo questions are paraphrased. Questions 6–11 are Ross-based practice. */
(function () {
  const L = (en, ru, ko, uz) => [en, ru, ko, uz];
  const q = (topic, prompt, choices, answer, reason) => ({ topic, prompt, choices, answer, reason });
  window.FINANCE_QUIZ = [
    q('sole', L('Which description fits a sole proprietorship?', 'Какое описание подходит индивидуальному предприятию?', '개인기업에 해당하는 설명은?', 'Yakka tadbirkorlikka qaysi ta’rif mos?'), [
      L('Separate legal entity issuing shares','Отдельное лицо, выпускающее акции','주식 발행 별도 법인','Aksiya chiqaruvchi alohida shaxs'),
      L('One owner runs it and bears unlimited personal liability','Один владелец управляет и несёт неограниченную личную ответственность','한 소유자가 운영하고 무한 개인책임을 짐','Bitta ega boshqaradi va cheklanmagan javobgar'),
      L('All owners have limited liability and can manage it','У всех владельцев ограниченная ответственность и право управления','모든 소유자가 유한책임으로 경영','Hamma ega cheklangan javobgar va boshqaradi'),
      L('It has general and limited partners','В нём есть полные и ограниченные партнёры','무한책임·유한책임 조합원이 있음','To‘liq va cheklangan sheriklari bor'),
    ], 1),
    q('partners', L('What is true of limited partners in the quiz model?', 'Что верно об ограниченных партнёрах в модели квиза?', '퀴즈 모형에서 유한책임 조합원의 특징은?', 'Kviz modelida cheklangan sherikka nima xos?'), [
      L('They manage daily and have unlimited liability','Ежедневно управляют и несут неограниченную ответственность','일상 경영과 무한책임','Kundalik boshqaruv va cheklanmagan javobgarlik'),
      L('They personally owe all firm debts','Лично отвечают по всем долгам','기업 채무 전부 개인 부담','Firmaning barcha qarzlari uchun shaxsan javobgar'),
      L('They have limited liability and leave management to the general partner','Имеют ограниченную ответственность и оставляют управление полному партнёру','유한책임이고 경영은 무한책임 조합원에게 맡김','Cheklangan javobgar va boshqaruvni to‘liq sherikka qoldiradi'),
      L('They have limited liability and full management authority','Имеют ограниченную ответственность и полные полномочия управления','유한책임과 완전한 경영권','Cheklangan javobgarlik va to‘liq boshqaruv'),
    ], 2),
    q('corporation', L('Which form in the quiz gives all owners limited liability, permits owner management, and typically uses pass-through taxation by default?', 'Какая форма в квизе даёт всем владельцам ограниченную ответственность, право управления и обычно сквозное налогообложение по умолчанию?', '퀴즈에서 소유자 모두 유한책임이고 직접 경영할 수 있으며 일반적으로 기본 통과과세인 형태는?', 'Kvizda barcha egalari cheklangan javobgar, boshqara oladigan va odatda o‘tuvchi soliqqa ega shakl qaysi?'), [
      'General partnership', 'Limited partnership', 'Sole proprietorship', 'LLC',
    ], 3),
    q('tax', L('The company earns $5.00 per share before tax, pays 30% corporate tax, and distributes the rest. Shareholders pay 20% on dividends. What is the total effective tax rate?', 'Компания заработала $5 на акцию до налога, уплатила 30% и распределила остаток. Дивиденды облагаются по ставке 20%. Какова общая эффективная ставка?', '세전 주당 이익은 $5, 법인세는 30%, 나머지를 배당합니다. 배당세 20%일 때 총 실효세율은?', 'Soliqdan oldin aksiyaga $5, korporativ soliq 30%, qoldiq dividend. Dividend solig‘i 20%. Jami stavka qancha?'), ['20%','30%','44%','50%'], 2, '$5 × 0.70 × 0.80 = $2.80 · ($5 − $2.80)/$5 = 44%'),
    q('tax', L('How is an S corporation treated in the simplified U.S. quiz model?', 'Как в упрощённой модели квиза облагается S corporation в США?', '퀴즈의 미국 S 법인 모형에서 과세는?', 'Kvizdagi AQSh S korporatsiyasi modelida soliq qanday?'), [
      L('Corporate tax, then another tax on dividends','Налог компании, затем налог на дивиденды','법인세 후 배당 과세','Korporativ soliq, keyin dividend solig‘i'),
      L('Income passes through to shareholders','Прибыль проходит к акционерам для налогообложения у них','이익이 주주에게 통과','Foyda aksiyadorlarga o‘tadi'),
      L('No taxes at either level','Налогов нет ни на одном уровне','어느 단계에서도 과세 없음','Ikki darajada ham soliq yo‘q'),
      L('Owners have unlimited personal liability','Владельцы несут неограниченную ответственность','주주가 무한책임','Egalar cheklanmagan javobgar'),
    ], 1),
    q('decisions', L('Choosing whether to build a new plant is which decision?', 'К какому виду относится решение о строительстве нового завода?', '새 공장 건설 여부를 정하는 것은?', 'Yangi zavod qurish qarori qaysi tur?'), ['Working capital','Capital budgeting','Capital structure','Secondary market'], 1),
    q('decisions', L('Choosing between issuing shares and borrowing is which decision?', 'Выбор между выпуском акций и займом относится к чему?', '주식 발행과 차입 중 선택은?', 'Aksiya chiqarish yoki qarz olish qarori qaysi?'), ['Working capital','Capital budgeting','Capital structure','Accounting depreciation'], 2),
    q('decisions', L('Managing receivables and short-term obligations is mainly what?', 'Управление дебиторской задолженностью и краткосрочными обязательствами относится к чему?', '매출채권과 단기 의무 관리는?', 'Debitorlik va qisqa majburiyatlarni boshqarish nima?'), ['Working capital management','Capital budgeting','Long-term bond valuation','Agency costs'], 0),
    q('goal', L('What objective does Ross give for a publicly traded firm?', 'Какую цель Ross ставит публичной компании?', 'Ross가 제시한 상장기업의 목표는?', 'Ross ochiq firma uchun qaysi maqsadni beradi?'), [
      L('Maximize sales alone','Максимизировать только продажи','매출만 최대화','Faqat sotuvni oshirish'),
      L('Maximize current market value of existing equity','Максимизировать текущую рыночную стоимость доли существующих акционеров','기존 주주 지분의 현재 시장가치 최대화','Mavjud egalar ulushining joriy bozor qiymatini oshirish'),
      L('Minimize the number of shareholders','Минимизировать число акционеров','주주 수 최소화','Aksiyadorlar sonini kamaytirish'),
      L('Maximize current accounting profit alone','Максимизировать только текущую бухгалтерскую прибыль','당기 회계이익만 최대화','Faqat joriy hisob foydasini oshirish'),
    ], 1),
    q('agency', L('A manager rejects a valuable project to preserve a personal perk. What does this illustrate?', 'Менеджер отклоняет выгодный проект, чтобы сохранить личную привилегию. Что это иллюстрирует?', '경영자가 개인 특혜를 위해 가치 있는 프로젝트를 거부합니다. 무엇인가요?', 'Menejer shaxsiy imtiyoz uchun foydali loyihani rad etadi. Bu nima?'), ['Primary issue','Liquidity','Agency conflict','Discounting'], 2),
    q('markets', L('An investor buys an outstanding share from another investor. What market is this?', 'Инвестор покупает уже выпущенную акцию у другого инвестора. Какой это рынок?', '투자자가 다른 투자자의 기존 주식을 삽니다. 어떤 시장인가요?', 'Investor avval chiqarilgan aksiyani boshqa investordan oladi. Qaysi bozor?'), [
      L('Primary','Первичный','발행시장','Birlamchi'), L('Secondary','Вторичный','유통시장','Ikkilamchi'), L('New corporate issue','Новый выпуск компании','기업의 신규발행','Firmaning yangi chiqarishi'), L('Internal project budget','Внутренний бюджет проекта','내부 투자예산','Ichki loyiha budjeti'),
    ], 1),
    q('cap', L('Eight million shares trade for $30. Book equity is $60 million. Find market capitalization and market-to-book, and choose the interpretation that fits the quiz.', 'В обращении 8 млн акций по $30. Балансовый капитал $60 млн. Найди капитализацию, market-to-book и подходящую интерпретацию.', '800만 주가 $30, 장부 자본은 $60m입니다. 시가총액, 시장가/장부가, 올바른 해석은?', '8 mln aksiya $30 dan. Balans kapitali $60 mln. Kapitalizatsiya, market-to-book va mos talqinni toping.'), [
      L('$240m · 4.00 · growth stock', '$240 млн · 4,00 · акция роста', '$240m · 4.00 · 성장주', '$240 mln · 4,00 · o‘sish aksiyasi'),
      L('$240m · 4.00 · value stock', '$240 млн · 4,00 · стоимостная акция', '$240m · 4.00 · 가치주', '$240 mln · 4,00 · qiymat aksiyasi'),
      L('$60m · 0.25 · value stock', '$60 млн · 0,25 · стоимостная акция', '$60m · 0.25 · 가치주', '$60 mln · 0,25 · qiymat aksiyasi'),
      L('$240m · 0.25 · growth stock', '$240 млн · 0,25 · акция роста', '$240m · 0.25 · 성장주', '$240 mln · 0,25 · o‘sish aksiyasi'),
    ], 0, '$30 × 8m = $240m · $240m / $60m = 4.00'),
    q('ev', L('Market equity is $500m, debt is $200m, and cash is $50m. What is enterprise value?', 'Рыночный капитал $500 млн, долг $200 млн, деньги $50 млн. Чему равен EV?', '자기자본 시장가치 $500m, 부채 $200m, 현금 $50m입니다. EV는?', 'Bozor kapitali $500 mln, qarz $200 mln, pul $50 mln. EV qancha?'), ['$350m','$450m','$650m','$750m'], 2, '$500m + $200m − $50m = $650m'),
    q('income', L('Sales $80,000. Cost of goods $30,000. SG&A $15,000. D&A $5,000. Interest $4,000. Tax 25%. What is net income?', 'Выручка $80 000, себестоимость $30 000, коммерческие и административные расходы $15 000, амортизация $5 000, проценты $4 000, налог 25%. Какова чистая прибыль?', '매출 $80,000, 매출원가 $30,000, 판관비 $15,000, 감가상각 $5,000, 이자 $4,000, 세율 25%. 순이익은?', 'Savdo $80 000, tannarx $30 000, ma’muriy xarajat $15 000, amortizatsiya $5 000, foiz $4 000, soliq 25%. Sof foyda qancha?'), ['$19,500','$22,500','$26,000','$37,500'], 0, '($80,000 − $30,000 − $15,000 − $5,000 − $4,000) × (1 − .25) = $19,500'),
    q('coverage', L('Use the same company: sales $80,000, cost of goods $30,000, SG&A $15,000, D&A $5,000, interest $4,000. Find EBITDA divided by interest.', 'Та же компания: выручка $80 000, себестоимость $30 000, коммерческие и административные расходы $15 000, амортизация $5 000, проценты $4 000. Найди EBITDA ÷ проценты.', '같은 기업의 매출 $80,000, 매출원가 $30,000, 판관비 $15,000, 감가상각 $5,000, 이자 $4,000. EBITDA를 이자로 나누면?', 'Shu firma: savdo $80 000, tannarx $30 000, ma’muriy $15 000, amortizatsiya $5 000, foiz $4 000. EBITDA / foizni toping.'), ['6.50','7.50','8.75','12.50'], 2, 'EBITDA = $80,000 − $30,000 − $15,000 = $35,000 · $35,000/$4,000 = 8.75'),
    q('accrual', L('A $5,000 machine is delivered December 15, 2025 and paid February 10, 2026. When does accrual accounting recognize the revenue?', 'Станок за $5 000 доставлен 15 декабря 2025, оплата 10 февраля 2026. Когда признаётся выручка по методу начисления?', '장비 $5,000을 2025년 12월 15일에 납품하고 2026년 2월 10일에 대금을 받습니다. 수익 인식 시점은?', '$5 000 uskuna 2025-yil 15-dekabrda yetkazildi, pul 2026-yil 10-fevralda tushdi. Daromad qachon tan olinadi?'), [
      'Feb 10, 2026','Dec 15, 2025',L('Half on each date','Половина в каждую дату','각 날짜에 절반','Har sanada yarmi'),L('Only on the cash-flow statement','Только в отчёте о потоках','현금흐름표에서만','Faqat pul oqimi hisobotida'),
    ], 1),
    q('ocf', L('Starting from net income under the indirect method, which adjustment is correct?', 'При расчёте операционного потока косвенным методом какая корректировка верна?', '간접법에서 순이익을 조정할 때 맞는 것은?', 'Sof foydadan bilvosita usulda qaysi tuzatish to‘g‘ri?'), [
      L('Subtract depreciation','Вычесть амортизацию','감가상각 차감','Amortizatsiyani ayirish'),
      L('Add an increase in receivables','Прибавить рост дебиторской задолженности','매출채권 증가를 가산','Debitorlik o‘sishini qo‘shish'),
      L('Add an increase in inventory','Прибавить рост запасов','재고 증가를 가산','Zaxira o‘sishini qo‘shish'),
      L('Add an increase in payables','Прибавить рост кредиторской задолженности','매입채무 증가를 가산','Kreditorlik o‘sishini qo‘shish'),
    ], 3),
    q('cashflows', L('Which pairing with a cash-flow category is correct in the quiz?', 'Какая пара «операция и категория потока» верна в квизе?', '퀴즈에서 거래와 현금흐름 분류의 올바른 연결은?', 'Kvizda operatsiya va oqim toifasining qaysi jufti to‘g‘ri?'), [
      L('Dividends paid — financing','Выплата дивидендов — финансовая','배당 지급 — 재무','Dividend to‘lovi — moliyaviy'),
      L('Capital expenditure — financing','Капитальные затраты — финансовая','설비 투자 — 재무','Kapital xarajat — moliyaviy'),
      L('New borrowing — investing','Новый заём — инвестиционная','신규 차입 — 투자','Yangi qarz — investitsion'),
      L('Marketable securities purchase — operating','Покупка рыночных бумаг — операционная','유가증권 구입 — 영업','Qimmatli qog‘oz xaridi — operatsion'),
    ], 0),
    q('quick', L('Cash $3m, short-term investments $2m, receivables $10m, inventory $15m, current liabilities $20m. Find the quick ratio.', 'Деньги $3 млн, краткосрочные инвестиции $2 млн, дебиторская задолженность $10 млн, запасы $15 млн, краткосрочные обязательства $20 млн. Найди quick ratio.', '현금 $3m, 단기투자 $2m, 매출채권 $10m, 재고 $15m, 유동부채 $20m입니다. 당좌비율은?', 'Naqd $3 mln, qisqa investitsiya $2 mln, debitorlik $10 mln, zaxira $15 mln, joriy majburiyat $20 mln. Tez likvidlik qancha?'), ['1.50','0.75','0.25','0.15'], 1, '($3m + $2m + $10m) ÷ $20m = 0.75'),
    q('pe', L('Net income is $30m, there are 10m shares, and one share costs $45. Find P/E.', 'Чистая прибыль $30 млн, акций 10 млн, цена акции $45. Найди P/E.', '순이익 $30m, 주식 10m 주, 주가 $45입니다. P/E는?', 'Sof foyda $30 mln, 10 mln aksiya, narxi $45. P/E qancha?'), ['0.07','1.50','10.00','15.00'], 3, 'EPS = $30m / 10m = $3 · P/E = $45 / $3 = 15.00'),
    q('book', L('Which statement is true in the quiz model?', 'Что верно о стоимости собственного капитала в квизе?', '퀴즈 모형의 자본 가치에 대해 맞는 것은?', 'Kviz modelida kapital qiymati haqida qaysi gap to‘g‘ri?'), [
      L('Book and market equity always match','Балансовый и рыночный капитал всегда равны','장부가와 시장가는 항상 같음','Balans va bozor qiymati doim teng'),
      L('Market equity is negative when liabilities exceed assets','Рыночный капитал отрицателен, если обязательства больше активов','부채가 자산보다 크면 시장 자본은 음수','Majburiyat aktivdan katta bo‘lsa bozor kapitali manfiy'),
      L('Book equity can be negative while market equity is nonnegative','Балансовый капитал может быть отрицательным, рыночный — неотрицателен','장부 자본은 음수일 수 있고 시장 자본은 음수가 아님','Balans kapitali manfiy bo‘lishi mumkin, bozor kapitali manfiy emas'),
      L('The balance sheet includes every valuable resource','Баланс отражает все ценные ресурсы компании','재무상태표는 모든 가치 있는 자원을 포함','Balans barcha qimmatli resursni o‘z ichiga oladi'),
    ], 2),
    q('trade', L('Give 8 oz of gold priced at $1,800/oz and receive 15 oz of platinum at $1,000/oz. What is the market net value and decision?', 'Отдаём 8 унций золота по $1 800 и получаем 15 унций платины по $1 000. Какова чистая стоимость обмена по рынку и стоит ли его принять?', '온스당 $1,800인 금 8온스를 주고 $1,000인 백금 15온스를 받습니다. 시장 순가치와 결정은?', '$1 800 dan 8 unsiya oltin berib, $1 000 dan 15 unsiya platina olamiz. Sof bozor qiymati va qaror?'), [
      L('+$600; accept','+$600, принять','+$600, 수락','+$600, qabul'), L('−$600; reject','−$600, отклонить','−$600, 거절','−$600, rad'), L('+$15,000; accept','+$15 000, принять','+$15,000, 수락','+$15 000, qabul'), L('Cannot determine','Невозможно определить','판단 불가','Aniqlab bo‘lmaydi'),
    ], 0, '15 × $1,000 − 8 × $1,800 = +$600'),
    q('npv', L('Pay $200,000 today and receive a certain $210,000 in one year. The rate is 6%. Find NPV and decide.', 'Платим $200 000 сегодня и гарантированно получаем $210 000 через год. Ставка 6%. Найди NPV и решение.', '오늘 $200,000을 내고 1년 후 $210,000을 확실히 받습니다. 이자율 6%. NPV와 결정은?', 'Bugun $200 000 to‘lab, bir yil keyin aniq $210 000 olamiz. Stavka 6%. NPV va qaror?'), [
      L('+$10,000; accept','+$10 000, принять','+$10,000, 수락','+$10 000, qabul'),
      L('−$2,000; reject','−$2 000, отклонить','−$2,000, 거절','−$2 000, rad'),
      L('−$1,886.79; reject','−$1 886,79, отклонить','−$1,886.79, 거절','−$1 886,79, rad'),
      L('+$1,886.79; accept','+$1 886,79, принять','+$1,886.79, 수락','+$1 886,79, qabul'),
    ], 2, '$210,000 / 1.06 − $200,000 = −$1,886.79'),
    q('pv', L('A fixed risk-free payment of $1,000 is due in a year. The interest rate falls. What happens to its value today?', 'Безрисковая выплата $1 000 через год фиксирована. Ставка падает. Что произойдёт с текущей стоимостью?', '1년 후 확정 지급액은 $1,000입니다. 무위험 이자율이 내리면 현재가치는?', 'Bir yildagi aniq to‘lov $1 000. Xavfsiz stavka pasayadi. Joriy qiymat nima qiladi?'), [L('Rises','Растёт','상승','Oshadi'),L('Falls','Падает','하락','Pasayadi'),L('Unchanged','Не меняется','유지','O‘zgarmaydi'),'= $1,000'], 0),
    q('projects', L('Choose one: X has NPV $50,000 and pays sooner. Y has NPV $120,000 and pays later. Z has NPV −$10,000. The owner prefers cash now and can borrow at the market rate. What should the firm do?', 'Нужно выбрать один проект. X: NPV $50 000, деньги раньше. Y: NPV $120 000, деньги позже. Z: NPV −$10 000. Владелец хочет деньги сейчас и может занять по рыночной ставке. Что сделать?', 'X의 NPV는 $50,000, Y는 $120,000, Z는 −$10,000입니다. X가 더 빨리 지급합니다. 시장금리로 차입 가능할 때 하나를 고르세요.', 'Bir loyiha: X NPV $50 000 va erta to‘lov, Y $120 000 va kechroq, Z −$10 000. Ega hozir pul xohlaydi va bozor stavkasida qarz oladi. Qaysi qaror?'), [
      L('Choose X for earlier cash','Выбрать X ради ранней выплаты','빠른 현금 때문에 X','Erta pul uchun X'),
      L('Choose Y; borrow if cash is needed earlier','Выбрать Y, при необходимости занять под будущие потоки','Y 선택, 필요하면 차입','Y ni tanlang, kerak bo‘lsa qarz oling'),
      L('Reject all projects','Отклонить все проекты','모두 거절','Hammasini rad eting'),
      L('Ignore NPV','Отказаться от NPV','NPV 무시','NPVni ishlatmang'),
    ], 1),
    q('arbitrage', L('When is there an arbitrage opportunity in the quiz?', 'Когда в квизе возникает возможность арбитража?', '어떤 경우 차익거래 기회인가요?', 'Kvizda arbitraj imkoniyati qachon bor?'), [
      L('High return with high risk','Высокая доходность с высоким риском','고위험 고수익','Yuqori xavf bilan yuqori foyda'),
      L('Any project has positive NPV','У проекта положительный NPV','프로젝트 NPV가 양수','Loyiha NPVsi ijobiy'),
      L('Different goods have different prices','У разных товаров разные цены','다른 상품 가격이 다름','Turli tovarlar turli narxda'),
      L('A profit with no risk and zero net investment','Прибыль без риска и чистых вложений','순투자와 위험 없는 이익','Xavfsiz, sof sarmoyasiz foyda'),
    ], 3),
    q('pv', L('A risk-free security pays $1,000 in one year. The rate is 4%. Find its price today.', 'Безрисковая выплата $1 000 через год. Ставка 4%. Найди сегодняшнюю цену.', '1년 후 무위험 지급액 $1,000, 이자율 4%. 오늘 가격은?', 'Bir yildan keyin xavfsiz to‘lov $1 000. Stavka 4%. Bugungi narx?'), ['$960.00','$961.54','$1,000.00','$1,040.00'], 1, '$1,000 / 1.04 = $961.54'),
    q('arbitrage', L('A one-year risk-free bond pays $1,000. At 5% its fair price is $952.38, but it trades for $940. What do arbitrageurs do?', 'Безрисковая облигация выплатит $1 000 через год. При ставке 5% справедливая цена $952,38, на рынке $940. Что делают арбитражёры?', '1년 후 $1,000을 지급하는 채권의 공정가격은 5%에서 $952.38입니다. 거래가격이 $940이라면?', 'Bir yillik xavfsiz obligatsiya $1 000 to‘laydi. 5% da adolatli narx $952,38, bozor narxi $940. Arbitrajchi nima qiladi?'), [
      L('Sell and invest at 5%; price falls','Продать и вложить под 5%, цена падает','매도하고 5% 투자, 가격 하락','Sotib 5% ga joylang, narx tushadi'),
      L('Do nothing','Ничего не делать','아무것도 하지 않음','Hech narsa qilmang'),
      L('Borrow at 5% and buy; price rises','Занять под 5% и купить, цена растёт','5%로 빌려 매수, 가격 상승','5% da qarz olib xarid, narx oshadi'),
      L('Sell and borrow at 5%; price rises','Продать и занять под 5%, цена растёт','매도하고 5% 차입, 가격 상승','Sotib 5% da qarz oling, narx oshadi'),
    ], 2, '$1,000 − $940 × 1.05 = $13'),
    q('yield', L('A risk-free bond pays $1,000 in one year and trades today for $943.40. What is the risk-free rate?', 'Безрисковая облигация выплатит $1 000 через год, сегодня стоит $943,40. Какая безрисковая ставка?', '1년 후 $1,000 지급 채권이 오늘 $943.40입니다. 무위험 이자율은?', 'Bir yildagi to‘lov $1 000, bugungi narx $943,40. Xavfsiz stavka?'), ['5.66%','6.00%','6.60%','9.43%'], 1, '$1,000 / $943.40 − 1 ≈ 6.00%'),
    q('oneprice', L('A costs $300, B costs $450, and C exactly replicates their combined cash flows. What must C cost?', 'A стоит $300, B — $450. C даёт точно такие же выплаты, как A и B вместе. Сколько стоит C?', 'A는 $300, B는 $450입니다. 같은 합산 현금흐름을 주는 C의 가격은?', 'A $300, B $450. C ikkalasining jami oqimini aynan beradi. C narxi qancha?'), ['$150','$375','$450','$750'], 3, '$300 + $450 = $750'),
  ];
})();
