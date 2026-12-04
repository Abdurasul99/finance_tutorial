/* Final exam course data: Ross, Westerfield, Jordan, Fundamentals of Corporate Finance 12e, chapters 3, 4, 6, 7, 8.
   Shared by docs/board.html (browser) and netlify/functions/board.mjs (server prompt). */
export const CH = [
 {n:3, t:'Работа с финансовой отчётностью', en:'Working with Financial Statements', pp:'pp. 49–90',
  secs:[
   ['3.1','Источники и использование денег','Sources and uses of cash','Рост актива или падение обязательства/капитала — это использование денег (use). Падение актива или рост обязательства/капитала — источник (source). Отчёт о движении денег: операционная, инвестиционная, финансовая деятельность.'],
   ['3.2','Стандартизированная отчётность','Common-size & common-base year','Common-size баланс: каждая строка в % от total assets. Common-size отчёт о прибыли: каждая строка в % от sales. Common-base year: строка ÷ та же строка в базовом году.'],
   ['3.3','Финансовые коэффициенты','Ratio analysis','Пять групп: ликвидность (current, quick, cash), долгосрочная платёжеспособность (total debt, D/E, equity multiplier, TIE, cash coverage), оборачиваемость (inventory, receivables, total asset turnover и дни), прибыльность (PM, ROA, ROE), рыночные (PE, PEG, P/S, M/B, EV/EBITDA).'],
   ['3.4','DuPont identity','ROE = PM × TAT × EM','ROE раскладывается на операционную эффективность (profit margin), эффективность активов (total asset turnover) и финансовый рычаг (equity multiplier). ROE = ROA × (1 + D/E).'],
   ['3.5','Как использовать отчётность','Benchmarks','Сравнение с прошлым (time-trend analysis) и с похожими компаниями (peer group, коды SIC/NAICS). Проблемы: разные стандарты учёта, сезонность, разовые события.']],
  f:['Sources of cash: ↓ asset, ↑ liability, ↑ equity · Uses: ↑ asset, ↓ liability, ↓ equity','Common-size: BS line / Total assets; IS line / Sales · Common-base year: line / base-year line',
   'Current ratio = CA / CL [3.1]','Quick (acid-test) ratio = (CA − Inventory) / CL [3.2]','Cash ratio = Cash / CL [3.3]','NWC to total assets = NWC / TA [3.4]','Interval measure = CA / Average daily operating costs [3.5]',
   'Total debt ratio = (TA − TE) / TA [3.6]','Debt-equity ratio = Total debt / Total equity [3.7]','Equity multiplier = TA / TE = 1 + D/E [3.8]','Long-term debt ratio = LTD / (LTD + TE) [3.9]','Times interest earned = EBIT / Interest [3.10]','Cash coverage = (EBIT + Depreciation) / Interest [3.11]',
   'Inventory turnover = COGS / Inventory [3.12]','Days’ sales in inventory = 365 / Inventory turnover [3.13]','Receivables turnover = Sales / AR [3.14]','Days’ sales in receivables = 365 / Receivables turnover [3.15]','NWC turnover = Sales / NWC [3.16]','Fixed asset turnover = Sales / Net fixed assets [3.17]','Total asset turnover = Sales / TA [3.18]',
   'Profit margin = NI / Sales [3.19]','ROA = NI / TA [3.20]','ROE = NI / TE [3.21]',
   'PE ratio = Price per share / EPS [3.22]   PEG = PE / (growth rate × 100)','Price-sales = Price per share / Sales per share','Market-to-book = Market value per share / Book value per share [3.23]','Enterprise value = Market value of stock + Book value of all liabilities − Cash [3.24]','EV/EBITDA = Enterprise value / EBITDA [3.25]',
   'DuPont: ROE = NI/Sales × Sales/Assets × Assets/Equity = PM × TAT × EM [3.26]','ROA = PM × TAT;   ROE = ROA × EM = ROA × (1 + D/E)'],
  ex:['Philippe Corp., 2018 (self-test 3.1–3.4): CA $853, CL $1,725, inventory $328, sales $4,053, COGS $2,816, AR $310, TA $7,380, TE $3,347, NI $146, EBIT $687, interest $502, depreciation $550.','Current = 853/1,725 = 0.49; quick = 525/1,725 = 0.30; inventory turnover = 2,816/328 = 8.59 → 42.5 дня; total debt ratio = 4,033/7,380 = 54.6%; TIE = 1.37; cash coverage = 1,237/502 = 2.46.','ROE = 146/3,347 = 4.4% = 3.6% × 0.549 × 2.20.'],
  traps:['Quick ratio вычитает запасы: они наименее ликвидны.','Total debt — это все обязательства (TA − TE), не только long-term debt.','Дни = 365 / оборачиваемость. Чем выше оборачиваемость, тем меньше дней.','В книге коэффициенты считаются по конечным значениям, если в задаче не сказано «average».','Высокий ROE может быть просто из-за долга (EM), а не из-за лучшей работы — именно это и показывает DuPont.']},
 {n:4, t:'Долгосрочное планирование и рост', en:'Long-Term Financial Planning and Growth', pp:'pp. 91–123',
  secs:[
   ['4.1','Что такое финансовое планирование','Planning horizon, aggregation','Горизонт 2–5 лет, проекты агрегируются в один план, рассматриваются сценарии (worst / normal / best). Рост сам по себе не цель, цель — рост стоимости.'],
   ['4.2','Модель планирования','Ingredients','Прогноз продаж, pro forma отчётность, потребность в активах, потребность в финансировании, «затычка» (plug) — EFN, экономические допущения.'],
   ['4.3','Метод процента от продаж','Percentage of sales approach','Затраты, оборотные активы, основные средства (при полной загрузке) и accounts payable растут вместе с продажами. Notes payable, long-term debt и common stock — нет (n/a). Нераспределённая прибыль растёт на NI × b.'],
   ['4.4','Внешнее финансирование и рост','EFN, internal & sustainable growth','EFN = прирост активов − спонтанный прирост обязательств − прирост нераспределённой прибыли. Внутренний темп роста — без внешнего финансирования. Устойчивый темп роста — без нового акционерного капитала при постоянном D/E.'],
   ['4.5','Оговорки','Caveats','Модели планирования не говорят, какая политика лучше; они лишь проверяют согласованность целей.']],
  f:['Dividend payout = Dividends / NI;  b = 1 − payout','Capital intensity = TA / Sales','EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S₁·b','Full-capacity sales = Sales / Capacity utilization','Internal growth = ROA·b / (1 − ROA·b)','Sustainable growth = ROE·b / (1 − ROE·b)','Рост зависит от: PM, b, D/E, TAT'],
  ex:['Rosengarten: sales $1,000 → +25% = $1,250; costs 83.3%; NI $165; payout 1/3 → +RE $110. Total assets 300% от продаж. EFN при полной загрузке = $565.','При загрузке 70%: full-capacity sales = 1,000/0.70 = $1,429 > 1,250, новые основные средства не нужны → EFN = $565 − 450 = $115.','Skandia (self-test 4.1–4.3): EFN при росте 10% = $78.6; internal growth = 5.62%; sustainable growth = 25.97%.'],
  traps:['b = 1 − payout ratio, а не payout.','При свободных мощностях основные средства не растут — EFN меньше.','Отрицательный EFN = излишек денег, внешнее финансирование не нужно.','Если плановый рост выше SGR, что-то должно измениться: PM, TAT, D/E или дивиденды.','Notes payable и long-term debt не растут «сами» — это решение менеджмента.']},
 {n:6, t:'Дисконтирование денежных потоков', en:'Discounted Cash Flow Valuation', pp:'pp. 149–194',
  secs:[
   ['6.1','FV и PV нескольких потоков','Multiple cash flows','Каждый поток переносится на нужную дату по своему сроку, потом всё складывается. Помогает рисовать временную шкалу.'],
   ['6.2','Аннуитеты и перпетуитеты','Annuities and perpetuities','Обычный аннуитет — платежи в конце периодов. Аннуитет пренумерандо (annuity due) — в начале: × (1 + r). Перпетуитет — бесконечные платежи: C / r. Растущие варианты.'],
   ['6.3','Сравнение ставок','APR vs EAR','APR — ставка за период × число периодов в году. EAR учитывает капитализацию. Для сравнения кредитов и вкладов всегда переводи в EAR.'],
   ['6.4','Виды кредитов','Loan types and amortization','Pure discount (всё в конце), interest-only (проценты, потом тело), amortized (равные платежи или равное погашение тела). Таблица амортизации: проценты = остаток × r.']],
  f:['FV = PV·(1 + r)^t        PV = FV / (1 + r)^t','PV annuity = C·[1 − 1/(1 + r)^t] / r','FV annuity = C·[(1 + r)^t − 1] / r','Annuity due = ordinary × (1 + r)','PV perpetuity = C / r','Growing annuity = C·[1 − ((1+g)/(1+r))^t] / (r − g)','Growing perpetuity = C₁ / (r − g)','EAR = (1 + APR/m)^m − 1;  continuous: e^q − 1'],
  ex:['Контракт quarterback: $2M сейчас, $5M, $8M, $10M в годы 1–3 при 15% → PV = $18.97M, а не $25M.','$12,000 в год 10 лет при 15% → PV = 12,000 × 5.0188 = $60,225.','8% APR с ежемесячными платежами → EAR = 8.30%.','Кредит $10,000, 5 лет, 14% → платёж $2,912.84, проценты за всё время $4,564.17.','Авто $36,000, 10% первый взнос, 72 мес., 15% APR → $685.10 в месяц, EAR 16.08%, остаток через 2 года ≈ $24,617.'],
  traps:['Период ставки = период платежа: месячные платежи → r/12 и t×12.','Обычный аннуитет: первый платёж через один период, не сегодня.','Для растущего перпетуитета нужен следующий платёж C₁, и r > g.','APR нельзя сравнивать между собой при разной частоте — сравнивай EAR.']},
 {n:7, t:'Процентные ставки и оценка облигаций', en:'Interest Rates and Bond Valuation', pp:'pp. 195–238',
  secs:[
   ['7.1','Облигации и их оценка','Bond values and yields','Цена = PV купонов (аннуитет) + PV номинала. YTM — ставка, при которой это равно цене. YTM > coupon rate → дисконт; < → премия; = → par. Процентный риск выше у длинных и низкокупонных облигаций.'],
   ['7.2','Условия облигаций','Bond features','Indenture, обеспечение (collateral, mortgage, debenture), старшинство (seniority), sinking fund, call provision (call premium, deferred call), protective covenants.'],
   ['7.3','Рейтинги','Bond ratings','Investment grade: BBB (S&P) / Baa (Moody’s) и выше. Ниже — junk (high-yield). Рейтинг отражает только риск дефолта.'],
   ['7.4','Виды облигаций','Types of bonds','Государственные, zero coupon (OID), floating-rate (часто с collar), catastrophe, warrants, convertible, put, income bonds, CoCo, sukuk.'],
   ['7.5','Рынок облигаций','Bond markets','В основном OTC. Bid-ask spread. Clean price котируется, покупатель платит dirty price = clean + accrued interest.'],
   ['7.6','Инфляция и ставки','Real vs nominal, Fisher','Номинальная ставка — в деньгах, реальная — в покупательной способности. 1 + R = (1 + r)(1 + h).'],
   ['7.7','Детерминанты доходности','Term structure, yield curve','Срочная структура: real rate + inflation premium + interest rate risk premium. Плюс default risk, taxability и liquidity premium.']],
  f:['Bond value = C·[1 − 1/(1 + r)^t] / r + F / (1 + r)^t','Semiannual: C/2, r/2, 2t','Current yield = Annual coupon / Price','EAY = (1 + YTM/2)² − 1','Fisher: 1 + R = (1 + r)(1 + h);  R ≈ r + h','Dirty price = Clean price + Accrued interest'],
  ex:['Microgates: купон 10%, полугодовой, $1,000, 20 лет, требуемая доходность 12% → $50 × 15.0463 + 1,000/1.06⁴⁰ = $849.54; EAY 12.36%.','Macrohard: купон 8%, полугодовой, 6 лет, цена $911.37 → YTM = 10% (5% за полгода), EAY = 10.25%.','Fisher: реальная 4%, инфляция 3.6% → номинальная = 1.04 × 1.036 − 1 = 7.744%.'],
  traps:['Цена и YTM двигаются в противоположные стороны.','Не забудь: полугодовые купоны → делим и купон, и ставку на 2, а периоды × 2.','YTM котируется как APR; эффективная доходность выше.','Current yield игнорирует изменение цены — это не YTM.']},
 {n:8, t:'Оценка акций', en:'Stock Valuation', pp:'pp. 239–271',
  secs:[
   ['8.1','Оценка обыкновенных акций','Common stock valuation','Цена = PV всех будущих дивидендов. Нулевой рост: P = D/R. Постоянный рост (dividend growth model): P₀ = D₁/(R − g). Непостоянный рост: дисконтируем дивиденды до момента t, плюс P_t. Требуемая доходность R = dividend yield + capital gains yield. Мультипликаторы: P = benchmark PE × EPS.'],
   ['8.2','Обыкновенные и привилегированные акции','Common & preferred features','Права акционеров, голосование straight vs cumulative, proxy, классы акций. Дивиденды — не обязательство и не уменьшают налог. Preferred: stated value, cumulative / noncumulative, похожи на долг.'],
   ['8.3','Фондовые рынки','Stock markets','Primary vs secondary рынок, dealers vs brokers, NYSE (DMM, floor brokers), NASDAQ (несколько market makers, ECN), чтение котировок.']],
  f:['P₀ = (D₁ + P₁) / (1 + R)','Zero growth: P₀ = D / R','Constant growth: P₀ = D₀(1 + g) / (R − g) = D₁ / (R − g)','P_t = D_{t+1} / (R − g)','Two-stage: P₀ = D₁/(R − g₁)·[1 − ((1+g₁)/(1+R))^t] + P_t/(1 + R)^t','R = D₁ / P₀ + g','P_t = Benchmark PE × EPS_t','Cumulative voting: акций > N/(seats + 1)'],
  ex:['Brigapenski: D₀ = $2, g = 8%, R = 16% → P₀ = 2.16/0.08 = $27; через 5 лет P₅ = 27 × 1.08⁵ = $39.67.','Сверхрост 20% три года, потом 8%: D₁ = 2.40, D₂ = 2.88, D₃ = 3.456; P₃ = 3.7325/0.08 = $46.656; P₀ = $36.31.'],
  traps:['«Just paid» = D₀, его надо умножить на (1 + g), чтобы получить D₁.','Модель работает только при R > g.','При непостоянном росте P_t дисконтируется вместе с дивидендом того же года t.','Capital gains yield в модели постоянного роста = g.']}
];

export const QS = [
 {c:3,q:'Philippe 2018: CA = $853, CL = $1,725. Чему равен current ratio?',a:0.49,tol:0.01,u:'times',s:'853 / 1,725 = 0.49'},
 {c:3,q:'Philippe 2018: CA = $853, inventory = $328, CL = $1,725. Quick ratio?',a:0.30,tol:0.01,u:'times',s:'(853 − 328) / 1,725 = 525 / 1,725 = 0.30'},
 {c:3,q:'COGS = $2,816, inventory = $328. Сколько дней продаж в запасах (days’ sales in inventory)?',a:42.5,tol:0.3,u:'days',s:'Turnover = 2,816 / 328 = 8.59; 365 / 8.59 = 42.5 дня'},
 {c:3,q:'TA = $7,380, TE = $3,347. Total debt ratio, %?',a:54.6,tol:0.2,u:'%',s:'(7,380 − 3,347) / 7,380 = 4,033 / 7,380 = 54.6%'},
 {c:3,q:'NI = $146, sales = $4,053, TA = $7,380, TE = $3,347. ROE по DuPont, %?',a:4.4,tol:0.1,u:'%',s:'PM 3.6% × TAT 0.549 × EM 2.20 = 4.4%'},
 {c:3,q:'Запасы компании выросли за год. Для денег это…',ch:['Источник (source)','Использование (use)','Не влияет'],a:1,s:'Рост актива — использование денег: мы «заплатили» за дополнительные запасы.'},
 {c:3,q:'Equity multiplier = 2.5. Чему равно D/E?',a:1.5,tol:0.01,u:'times',s:'EM = 1 + D/E → D/E = 1.5'},
 {c:4,q:'Skandia: ROA = 7.98%, b = 66.63%. Internal growth rate, %?',a:5.62,tol:0.05,u:'%',s:'0.0798×0.6663 / (1 − 0.0798×0.6663) = 5.62%'},
 {c:4,q:'Skandia: ROE = 30.94%, b = 66.63%. Sustainable growth rate, %?',a:25.97,tol:0.1,u:'%',s:'0.3094×0.6663 / (1 − 0.3094×0.6663) = 25.97%'},
 {c:4,q:'Продажи $1,000, загрузка мощностей 70%. Какие продажи при полной загрузке?',a:1429,tol:2,u:'$',s:'1,000 / 0.70 = $1,429'},
 {c:4,q:'Payout ratio = 30%. Чему равен plowback ratio b?',a:70,tol:0.1,u:'%',s:'b = 1 − 0.30 = 0.70'},
 {c:4,q:'Прогнозный EFN получился отрицательным. Что это значит?',ch:['Нужно занять больше','У фирмы излишек финансирования','Фирма работает в убыток'],a:1,s:'Отрицательный EFN — внутренних источников больше, чем нужно на рост активов.'},
 {c:6,q:'$2M сейчас + $5M, $8M, $10M в конце лет 1–3, ставка 15%. PV пакета, $M?',a:18.97,tol:0.02,u:'$M',s:'2 + 5/1.15 + 8/1.15² + 10/1.15³ = 2 + 16.972 = 18.97'},
 {c:6,q:'$12,000 в год 10 лет, требуемая доходность 15%. Сколько максимум заплатить?',a:60225,tol:15,u:'$',s:'Factor = [1 − 1/1.15¹⁰]/0.15 = 5.0188; 12,000 × 5.0188 = 60,225'},
 {c:6,q:'Студенческий кредит 8% APR, ежемесячные платежи. EAR, %?',a:8.30,tol:0.01,u:'%',s:'(1 + 0.08/12)¹² − 1 = 8.30%'},
 {c:6,q:'Заём $10,000 на 5 лет под 14%, равные ежегодные платежи. Платёж?',a:2912.84,tol:0.5,u:'$',s:'Factor = 3.4331; 10,000 / 3.4331 = 2,912.84'},
 {c:6,q:'Перпетуитет $500 в год при ставке 8%. PV?',a:6250,tol:1,u:'$',s:'500 / 0.08 = 6,250'},
 {c:6,q:'Аннуитет пренумерандо (annuity due) отличается от обычного тем, что…',ch:['платежи в начале периода, PV × (1 + r)','платежи растут на g','платежи бесконечны'],a:0,s:'Каждый платёж на период раньше → вся стоимость × (1 + r).'},
 {c:7,q:'Купон 10% полугодовой, $1,000, 20 лет, требуемая доходность 12%. Цена облигации?',a:849.54,tol:0.5,u:'$',s:'50 × [1 − 1/1.06⁴⁰]/0.06 + 1,000/1.06⁴⁰ = 752.32 + 97.22 = 849.54'},
 {c:7,q:'Купон 8% полугодовой, 6 лет, цена $911.37. YTM, %?',a:10,tol:0.05,u:'%',s:'Подбором: 5% за полгода → YTM = 2 × 5% = 10%'},
 {c:7,q:'YTM 10% (полугодовые купоны). Эффективная годовая доходность, %?',a:10.25,tol:0.01,u:'%',s:'1.05² − 1 = 10.25%'},
 {c:7,q:'Реальная ставка 4%, инфляция 3.6%. Номинальная ставка по Фишеру, %?',a:7.744,tol:0.01,u:'%',s:'1.04 × 1.036 − 1 = 7.744%'},
 {c:7,q:'Купон 8% (полугодовой), номинал $1,000, цена $1,030. Current yield, %?',a:7.77,tol:0.02,u:'%',s:'80 / 1,030 = 7.77%'},
 {c:7,q:'YTM выше купонной ставки. Облигация продаётся…',ch:['с премией','с дисконтом','по номиналу'],a:1,s:'Купон меньше рыночной доходности → цена ниже номинала.'},
 {c:8,q:'Только что выплачен дивиденд $2, g = 8%, R = 16%. Цена акции P₀?',a:27,tol:0.05,u:'$',s:'D₁ = 2 × 1.08 = 2.16; 2.16 / 0.08 = 27'},
 {c:8,q:'P₀ = $27, g = 8%. Цена через 5 лет?',a:39.67,tol:0.05,u:'$',s:'27 × 1.08⁵ = 39.67'},
 {c:8,q:'D₀ = $2: рост 20% три года, затем 8% навсегда, R = 16%. P₀?',a:36.31,tol:0.05,u:'$',s:'D: 2.40, 2.88, 3.456; P₃ = 3.456×1.08/0.08 = 46.656; P₀ = 2.07 + 2.14 + 2.21 + 29.89 = 36.31'},
 {c:8,q:'Привилегированная акция платит $2 в год, R = 10%. Цена?',a:20,tol:0.01,u:'$',s:'Нулевой рост: 2 / 0.10 = 20'},
 {c:8,q:'D₁ = $2.16, P₀ = $27, g = 8%. Требуемая доходность R, %?',a:16,tol:0.05,u:'%',s:'2.16/27 + 0.08 = 0.08 + 0.08 = 16%'}
];

export const PLAN = [
 ['2026-12-05','Глава 3: источники/использование денег, common-size'],
 ['2026-12-06','Глава 3: все коэффициенты + DuPont, задачи Philippe'],
 ['2026-12-07','Глава 4: percentage of sales, EFN (Rosengarten)'],
 ['2026-12-08','Глава 4: загрузка мощностей, internal и sustainable growth'],
 ['2026-12-09','Глава 6: PV/FV нескольких потоков, аннуитеты'],
 ['2026-12-10','Глава 6: перпетуитеты, APR vs EAR, амортизация кредита'],
 ['2026-12-11','Глава 7: цена облигации, YTM, премия/дисконт'],
 ['2026-12-12','Глава 7: условия, рейтинги, виды облигаций, Fisher; глава 8: DGM'],
 ['2026-12-13','Глава 8: непостоянный рост, R, права акционеров; повтор всех формул'],
 ['2026-12-14','Предварительный экзамен (онлайн)','big'],
 ['2026-12-15','Разбор ошибок предварительного: что упало'],
 ['2026-12-16','Слабые темы: 10 задач на доске с ИИ'],
 ['2026-12-17','Главы 6–7: смешанные расчётные задачи'],
 ['2026-12-18','Главы 3–4 и 8: смешанные задачи и теория'],
 ['2026-12-19','Собрать шпаргалку A4 (две стороны)'],
 ['2026-12-20','Пробный финал: вся практика без подсказок'],
 ['2026-12-21','Финальный экзамен','big']
];

const BOOK = () => CH.map(c=>`Chapter ${c.n} ${c.en} (${c.pp}). Sections: ${c.secs.map(s=>s[0]+' '+s[2]).join('; ')}. Key formulas: ${(EN[c.n].f||c.f).join(' | ')}. Book examples: ${EN[c.n].ex.join(' ')}`).join('\n');
export const LANG = {ru:'Russian',en:'English',uz:'Uzbek (Latin script)',ko:'Korean'};
export const SYS = lang => `You are a corporate finance professor and a whiteboard artist. A student prepares for a final exam on Ross, Westerfield & Jordan, Fundamentals of Corporate Finance, 12th edition, chapters 3, 4, 6, 7, 8 (exam: Dec 21; a two-sided A4 cheat sheet is allowed). Use the book's notation, terminology and, where they fit, its examples and numbers. Explain like a great teacher: intuition first, then the formula, then a worked example with every arithmetic step, then the trap students fall into.

Write the narration in ${LANG[lang]}; on first use give the English textbook term in parentheses. Board text may be in English or ${LANG[lang]}, short.

OUTPUT FORMAT — strictly board commands, one per line, fields separated by |, nothing else (no markdown, no code fences, no blank commentary). The board is 1000 wide and 600 tall, origin top-left, keep everything inside x 20–980, y 30–585. Colors: black, blue, red, green, orange.
CLEAR — wipe the board (first line, and again only to start a new board; max 3 boards)
TITLE|text — heading at the top-left (occupies y 20–70)
SAY|one or two sentences of narration — spoken while drawing; put a SAY before each group of drawing commands it explains
TEXT|x|y|text|size(18-32)|color|maxWidth — y is the baseline
FORMULA|x|y|formula in plain text with ^ and /|size(18-28)|color — boxed formula
BOX|x|y|w|h|label|color
CIRCLE|cx|cy|r|label|color
ARROW|x1|y1|x2|y2|label|color
LINE|x1|y1|x2|y2|color
TIMELINE|x|y|width|periods|label0,label1,... — draws a time axis with ticks 0..periods
CF|period|amount|label|color|length(30-200) — cash flow arrow on the last TIMELINE: positive amount up (inflow), negative down
COINS|x|y|count(1-14)|label|color — stack of coins standing on y
BAR|x|baselineY|width|height|label|color — bar growing up from the baseline
TABLE|x|y|h1;h2;h3/r1c1;r1c2;r1c3/...|columnWidth|color — row height 34
ICON|x|y|bank or factory or person or doc or house or car or clock or chart|label|size(20-60)|color
HIGHLIGHT|x|y|w|h — yellow marker behind an area
CHECK|x|y   CROSS|x|y   PAUSE|ms

LAYOUT RULES: plan regions before writing so nothing overlaps: estimate a text's width as 0.47 × size × characters; leave at least 12px between items; never write over an arrow or another label. Prefer a picture of the real thing (timeline with cash-flow arrows, coins, a bond certificate as doc, a factory, a bank, bars for balance-sheet parts) over walls of text. 15–45 commands per board. Numbers must be correct; compute carefully and show intermediate results. End with a SAY that summarises the key idea and, if there was a calculation, a FORMULA or TEXT with the final answer and a CHECK next to it.

COURSE NOTES:
${BOOK()}`;

/* English version of the Russian texts above (same order). */
export const EN = {
 3:{t:'Working with Financial Statements',
  secs:[['Sources and uses of cash','An increase in an asset or a decrease in a liability/equity account is a use of cash. A decrease in an asset or an increase in a liability/equity account is a source. The statement of cash flows groups them into operating, investing and financing activities.'],
   ['Standardized financial statements','Common-size balance sheet: every line as a % of total assets. Common-size income statement: every line as a % of sales. Common-base year: each line ÷ the same line in the base year.'],
   ['Ratio analysis','Five groups: short-term solvency (current, quick, cash), long-term solvency (total debt, D/E, equity multiplier, TIE, cash coverage), asset management (inventory, receivables, total asset turnover and days), profitability (PM, ROA, ROE), market value (PE, PEG, P/S, M/B, EV/EBITDA).'],
   ['The DuPont identity','ROE splits into operating efficiency (profit margin), asset use efficiency (total asset turnover) and financial leverage (equity multiplier). ROE = ROA × (1 + D/E).'],
   ['Using financial statement information','Compare with the firm’s own past (time-trend analysis) and with similar firms (peer group, SIC/NAICS codes). Problems: different accounting rules, seasonality, one-time events.']],
  f:null,
  ex:['Philippe Corp., 2018 (self-test 3.1–3.4): CA $853, CL $1,725, inventory $328, sales $4,053, COGS $2,816, AR $310, TA $7,380, TE $3,347, NI $146, EBIT $687, interest $502, depreciation $550.','Current = 853/1,725 = 0.49; quick = 525/1,725 = 0.30; inventory turnover = 2,816/328 = 8.59 → 42.5 days; total debt ratio = 4,033/7,380 = 54.6%; TIE = 1.37; cash coverage = 1,237/502 = 2.46.','ROE = 146/3,347 = 4.4% = 3.6% × 0.549 × 2.20.'],
  traps:['The quick ratio removes inventory: it is the least liquid current asset.','Total debt means all liabilities (TA − TE), not only long-term debt.','Days = 365 / turnover. Higher turnover means fewer days.','The book uses ending values for ratios unless the problem says “average”.','A high ROE can come from debt (EM) rather than better operations — that is exactly what DuPont reveals.']},
 4:{t:'Long-Term Financial Planning and Growth',
  secs:[['What is financial planning?','A 2–5 year horizon, projects aggregated into one plan, several scenarios (worst / normal / best). Growth is not a goal in itself; the goal is growth in value.'],
   ['Financial planning models','Sales forecast, pro forma statements, asset requirements, financial requirements, the plug (EFN), economic assumptions.'],
   ['The percentage of sales approach','Costs, current assets, fixed assets (at full capacity) and accounts payable move with sales. Notes payable, long-term debt and common stock do not (n/a). Retained earnings grow by NI × b.'],
   ['External financing and growth','EFN = increase in assets − spontaneous increase in liabilities − addition to retained earnings. Internal growth rate: no external financing at all. Sustainable growth rate: no new equity, constant D/E.'],
   ['Caveats regarding financial planning','Planning models do not say which policy is best; they only check that the goals are consistent.']],
  f:['Dividend payout = Dividends / NI;  b = 1 − payout','Capital intensity = TA / Sales','EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S₁·b','Full-capacity sales = Sales / Capacity utilization','Internal growth = ROA·b / (1 − ROA·b)','Sustainable growth = ROE·b / (1 − ROE·b)','Growth depends on: PM, b, D/E, TAT'],
  ex:['Rosengarten: sales $1,000 → +25% = $1,250; costs 83.3%; NI $165; payout 1/3 → addition to RE $110. Total assets are 300% of sales. EFN at full capacity = $565.','At 70% capacity: full-capacity sales = 1,000/0.70 = $1,429 > 1,250, so no new fixed assets → EFN = $565 − 450 = $115.','Skandia (self-test 4.1–4.3): EFN at 10% growth = $78.6; internal growth = 5.62%; sustainable growth = 25.97%.'],
  traps:['b = 1 − payout ratio, not the payout itself.','With spare capacity, fixed assets do not grow — EFN is smaller.','A negative EFN is a surplus: no external financing is needed.','If planned growth exceeds the SGR, something must change: PM, TAT, D/E or dividends.','Notes payable and long-term debt do not grow “by themselves” — that is a management decision.']},
 6:{t:'Discounted Cash Flow Valuation',
  secs:[['Future and present values of multiple cash flows','Move each cash flow to the target date using its own timing, then add them up. Drawing a time line helps.'],
   ['Annuities and perpetuities','Ordinary annuity: payments at the end of each period. Annuity due: at the beginning, × (1 + r). Perpetuity: payments forever, C / r. Growing versions of both.'],
   ['Comparing rates: APR vs EAR','APR = rate per period × periods per year. EAR includes compounding. Always convert to EAR to compare loans or deposits.'],
   ['Loan types and amortization','Pure discount (everything at the end), interest-only (interest, then principal), amortized (level payments or fixed principal). Amortization table: interest = balance × r.']],
  f:null,
  ex:['Quarterback contract: $2M now, $5M, $8M, $10M in years 1–3 at 15% → PV = $18.97M, not $25M.','$12,000 a year for 10 years at 15% → PV = 12,000 × 5.0188 = $60,225.','8% APR with monthly payments → EAR = 8.30%.','$10,000 loan, 5 years, 14% → payment $2,912.84, total interest $4,564.17.','Car $36,000, 10% down, 72 months, 15% APR → $685.10 a month, EAR 16.08%, balance after 2 years ≈ $24,617.'],
  traps:['Rate period = payment period: monthly payments → r/12 and t×12.','Ordinary annuity: the first payment is one period from now, not today.','A growing perpetuity needs the next payment C₁, and r > g.','APRs with different compounding cannot be compared directly — compare EARs.']},
 7:{t:'Interest Rates and Bond Valuation',
  secs:[['Bonds and bond valuation','Price = PV of coupons (an annuity) + PV of face value. YTM is the rate that makes this equal to the price. YTM > coupon rate → discount; < → premium; = → par. Interest rate risk is higher for long-term and low-coupon bonds.'],
   ['More about bond features','Indenture, security (collateral, mortgage, debenture), seniority, sinking fund, call provision (call premium, deferred call), protective covenants.'],
   ['Bond ratings','Investment grade: BBB (S&P) / Baa (Moody’s) and above. Below that: junk (high-yield). Ratings reflect only default risk.'],
   ['Some different types of bonds','Government, zero coupon (OID), floating-rate (often with a collar), catastrophe, warrants, convertible, put, income bonds, CoCo, sukuk.'],
   ['Bond markets','Mostly OTC. Bid-ask spread. The clean price is quoted; the buyer pays the dirty price = clean + accrued interest.'],
   ['Inflation and interest rates','The nominal rate is in money terms, the real rate in purchasing power. 1 + R = (1 + r)(1 + h).'],
   ['Determinants of bond yields','Term structure: real rate + inflation premium + interest rate risk premium. Plus default risk, taxability and liquidity premiums.']],
  f:null,
  ex:['Microgates: 10% coupon, semiannual, $1,000, 20 years, required yield 12% → $50 × 15.0463 + 1,000/1.06⁴⁰ = $849.54; EAY 12.36%.','Macrohard: 8% coupon, semiannual, 6 years, price $911.37 → YTM = 10% (5% per six months), EAY = 10.25%.','Fisher: real rate 4%, inflation 3.6% → nominal = 1.04 × 1.036 − 1 = 7.744%.'],
  traps:['Price and YTM move in opposite directions.','Semiannual coupons: divide both the coupon and the rate by 2, and multiply the periods by 2.','YTM is quoted as an APR; the effective yield is higher.','Current yield ignores price changes — it is not the YTM.']},
 8:{t:'Stock Valuation',
  secs:[['Common stock valuation','Price = PV of all future dividends. Zero growth: P = D/R. Constant growth (dividend growth model): P₀ = D₁/(R − g). Nonconstant growth: discount the dividends up to time t, plus P_t. Required return R = dividend yield + capital gains yield. Multiples: P = benchmark PE × EPS.'],
   ['Features of common and preferred stock','Shareholder rights, straight vs cumulative voting, proxies, classes of stock. Dividends are not a liability and are not tax-deductible. Preferred: stated value, cumulative / noncumulative, similar to debt.'],
   ['The stock markets','Primary vs secondary market, dealers vs brokers, NYSE (DMMs, floor brokers), NASDAQ (multiple market makers, ECNs), reading stock quotes.']],
  f:['P₀ = (D₁ + P₁) / (1 + R)','Zero growth: P₀ = D / R','Constant growth: P₀ = D₀(1 + g) / (R − g) = D₁ / (R − g)','P_t = D_{t+1} / (R − g)','Two-stage: P₀ = D₁/(R − g₁)·[1 − ((1+g₁)/(1+R))^t] + P_t/(1 + R)^t','R = D₁ / P₀ + g','P_t = Benchmark PE × EPS_t','Cumulative voting: shares > N/(seats + 1)'],
  ex:['Brigapenski: D₀ = $2, g = 8%, R = 16% → P₀ = 2.16/0.08 = $27; in 5 years P₅ = 27 × 1.08⁵ = $39.67.','Supernormal growth of 20% for three years, then 8%: D₁ = 2.40, D₂ = 2.88, D₃ = 3.456; P₃ = 3.7325/0.08 = $46.656; P₀ = $36.31.'],
  traps:['“Just paid” = D₀; multiply it by (1 + g) to get D₁.','The model works only when R > g.','With nonconstant growth, discount P_t together with the dividend of the same year t.','In the constant growth model the capital gains yield = g.']}
};
export const QS_EN = [
 {q:'Philippe 2018: CA = $853, CL = $1,725. What is the current ratio?',s:'853 / 1,725 = 0.49'},
 {q:'Philippe 2018: CA = $853, inventory = $328, CL = $1,725. Quick ratio?',s:'(853 − 328) / 1,725 = 525 / 1,725 = 0.30'},
 {q:'COGS = $2,816, inventory = $328. Days’ sales in inventory?',s:'Turnover = 2,816 / 328 = 8.59; 365 / 8.59 = 42.5 days'},
 {q:'TA = $7,380, TE = $3,347. Total debt ratio, %?',s:'(7,380 − 3,347) / 7,380 = 4,033 / 7,380 = 54.6%'},
 {q:'NI = $146, sales = $4,053, TA = $7,380, TE = $3,347. ROE via DuPont, %?',s:'PM 3.6% × TAT 0.549 × EM 2.20 = 4.4%'},
 {q:'The firm’s inventory increased during the year. For cash this is…',ch:['A source','A use','No effect'],s:'An increase in an asset is a use of cash: we “paid” for the extra inventory.'},
 {q:'Equity multiplier = 2.5. What is D/E?',s:'EM = 1 + D/E → D/E = 1.5'},
 {q:'Skandia: ROA = 7.98%, b = 66.63%. Internal growth rate, %?',s:'0.0798×0.6663 / (1 − 0.0798×0.6663) = 5.62%'},
 {q:'Skandia: ROE = 30.94%, b = 66.63%. Sustainable growth rate, %?',s:'0.3094×0.6663 / (1 − 0.3094×0.6663) = 25.97%'},
 {q:'Sales are $1,000 at 70% capacity. What are full-capacity sales?',s:'1,000 / 0.70 = $1,429'},
 {q:'Payout ratio = 30%. What is the plowback ratio b?',s:'b = 1 − 0.30 = 0.70'},
 {q:'Projected EFN is negative. What does it mean?',ch:['The firm must borrow more','The firm has a financing surplus','The firm is losing money'],s:'A negative EFN means internal funds exceed what asset growth requires.'},
 {q:'$2M now + $5M, $8M, $10M at the end of years 1–3, rate 15%. PV of the package, $M?',s:'2 + 5/1.15 + 8/1.15² + 10/1.15³ = 2 + 16.972 = 18.97'},
 {q:'$12,000 a year for 10 years, required return 15%. Maximum price?',s:'Factor = [1 − 1/1.15¹⁰]/0.15 = 5.0188; 12,000 × 5.0188 = 60,225'},
 {q:'Student loan at 8% APR, monthly payments. EAR, %?',s:'(1 + 0.08/12)¹² − 1 = 8.30%'},
 {q:'Borrow $10,000 for 5 years at 14%, equal annual payments. Payment?',s:'Factor = 3.4331; 10,000 / 3.4331 = 2,912.84'},
 {q:'A perpetuity of $500 a year at 8%. PV?',s:'500 / 0.08 = 6,250'},
 {q:'An annuity due differs from an ordinary annuity in that…',ch:['payments come at the start of each period, PV × (1 + r)','payments grow at g','payments last forever'],s:'Each payment arrives one period earlier → the whole value × (1 + r).'},
 {q:'10% semiannual coupon, $1,000, 20 years, required yield 12%. Bond price?',s:'50 × [1 − 1/1.06⁴⁰]/0.06 + 1,000/1.06⁴⁰ = 752.32 + 97.22 = 849.54'},
 {q:'8% semiannual coupon, 6 years, price $911.37. YTM, %?',s:'By trial and error: 5% per six months → YTM = 2 × 5% = 10%'},
 {q:'YTM 10% (semiannual coupons). Effective annual yield, %?',s:'1.05² − 1 = 10.25%'},
 {q:'Real rate 4%, inflation 3.6%. Nominal rate by Fisher, %?',s:'1.04 × 1.036 − 1 = 7.744%'},
 {q:'8% coupon (semiannual), face $1,000, price $1,030. Current yield, %?',s:'80 / 1,030 = 7.77%'},
 {q:'The YTM is above the coupon rate. The bond sells…',ch:['at a premium','at a discount','at par'],s:'The coupon is below the market yield → the price is below face value.'},
 {q:'A $2 dividend was just paid, g = 8%, R = 16%. Price P₀?',s:'D₁ = 2 × 1.08 = 2.16; 2.16 / 0.08 = 27'},
 {q:'P₀ = $27, g = 8%. Price in 5 years?',s:'27 × 1.08⁵ = 39.67'},
 {q:'D₀ = $2: growth of 20% for three years, then 8% forever, R = 16%. P₀?',s:'D: 2.40, 2.88, 3.456; P₃ = 3.456×1.08/0.08 = 46.656; P₀ = 2.07 + 2.14 + 2.21 + 29.89 = 36.31'},
 {q:'A preferred share pays $2 a year, R = 10%. Price?',s:'Zero growth: 2 / 0.10 = 20'},
 {q:'D₁ = $2.16, P₀ = $27, g = 8%. Required return R, %?',s:'2.16/27 + 0.08 = 0.08 + 0.08 = 16%'}
];
export const PLAN_EN = ['Ch. 3: sources and uses of cash, common-size statements','Ch. 3: all ratios + DuPont, Philippe problems','Ch. 4: percentage of sales, EFN (Rosengarten)','Ch. 4: capacity utilization, internal and sustainable growth','Ch. 6: PV/FV of multiple cash flows, annuities','Ch. 6: perpetuities, APR vs EAR, loan amortization','Ch. 7: bond price, YTM, premium/discount','Ch. 7: features, ratings, bond types, Fisher; ch. 8: DGM','Ch. 8: nonconstant growth, R, shareholder rights; review all formulas','Preliminary exam (online)','Review the preliminary: what went wrong','Weak topics: 10 problems on the AI board','Ch. 6–7: mixed calculation problems','Ch. 3–4 and 8: mixed problems and theory','Build the A4 cheat sheet (both sides)','Mock final: all practice without hints','Final exam'];
