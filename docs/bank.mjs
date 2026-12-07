// Generated: Berk & DeMarzo 3e GE solutions-manual problems, ch 4, 6, 7 — every number recomputed in Python.
export const BANK = [
{
"id": "4-1",
"ch": 4,
"en": "You have just taken out a five-year loan from a bank to buy an engagement ring. The ring costs $5000. You plan to put down $1000 and borrow $4000. You will need to make annual payments of $1000 at the end of each year. Show the timeline of the loan from your perspective. How would the timeline differ if you created it from the bank’s perspective?",
"ru": "Кольцо $5000: взнос $1000, кредит $4000 на 5 лет, платёж $1000 в конце каждого года. Нарисуй таймлайн для себя и для банка.",
"steps": [
{
"h": "Для тебя: в год 0 ты получаешь кредит",
"f": "год 0: +4,000",
"r": "+$4,000"
},
{
"h": "Потом 5 раз платишь в конце года",
"f": "годы 1–5: −1,000 каждый год",
"r": "−$1,000 × 5"
},
{
"h": "Для банка всё то же самое, но знаки наоборот",
"f": "год 0: −4,000; годы 1–5: +1,000",
"r": "знаки меняются"
}
],
"ans": "Ты: +4,000 в году 0 и −1,000 в годы 1–5. У банка те же потоки с обратным знаком."
},
{
"id": "4-2",
"ch": 4,
"en": "You currently have a four-year-old mortgage outstanding on your house. You make monthly payments of $1500. You have just made a payment. The mortgage has 26 years to go (i.e., it had an original term of 30 years). Show the timeline from your perspective. How would the timeline differ if you created it from the bank’s perspective?",
"ru": "Ипотеке 4 года, осталось 26 лет (312 мес.), платёж $1500 в месяц, платёж только что сделан. Таймлайн для тебя и для банка.",
"steps": [
{
"h": "Единица времени — месяц; осталось 26×12 платежей",
"f": "26 × 12 = 312",
"r": "312 месяцев"
},
{
"h": "Для тебя: −1,500 в месяцы 1…312 (в момент 0 ничего — платёж уже сделан)",
"f": "мес. 1…312: −1,500",
"r": "−$1,500 × 312"
},
{
"h": "Для банка — те же суммы со знаком плюс",
"f": "мес. 1…312: +1,500",
"r": "знаки наоборот"
}
],
"ans": "Месяцы 1–312: −$1,500 у тебя, +$1,500 у банка."
},
{
"id": "4-3",
"ch": 4,
"en": "Calculate the future value of $2000 in:\na. Five years at an interest rate of 5% per year.\nb. Ten years at an interest rate of 5% per year.\nc. Five years at an interest rate of 10% per year.\nd. Why is the amount of interest earned in part (a) less than half the amount of interest earned in part (b)?",
"ru": "Будущая стоимость $2000: (a) 5 лет под 5%, (b) 10 лет под 5%, (c) 5 лет под 10%, (d) почему проценты в (a) меньше половины процентов в (b)?",
"steps": [
{
"h": "Формула будущей стоимости",
"f": "FV = C × (1 + r)^n",
"r": ""
},
{
"h": "(a) 5 лет под 5%",
"f": "2,000 × 1.05^5",
"r": "$2,552.56"
},
{
"h": "(b) 10 лет под 5%",
"f": "2,000 × 1.05^10",
"r": "$3,257.79"
},
{
"h": "(c) 5 лет под 10%",
"f": "2,000 × 1.10^5",
"r": "$3,221.02"
},
{
"h": "(d) Проценты: (a) $552.56, (b) $1,257.79",
"f": "во 2-й пятилетке растут и проценты на проценты",
"r": "сложный процент"
}
],
"ans": "(a) $2,552.56; (b) $3,257.79; (c) $3,221.02; (d) за последние 5 лет проценты начисляются и на проценты первых 5 лет."
},
{
"id": "4-4",
"ch": 4,
"en": "What is the present value of $10,000 received:\na. Twelve years from today when the interest rate is 4% per year?\nb. Twenty years from today when the interest rate is 8% per year?\nc. Six years from today when the interest rate is 2% per year?",
"ru": "Приведённая стоимость $10,000, полученных: (a) через 12 лет при 4%, (b) через 20 лет при 8%, (c) через 6 лет при 2%.",
"steps": [
{
"h": "Формула",
"f": "PV = C / (1 + r)^n",
"r": ""
},
{
"h": "(a)",
"f": "10,000 / 1.04^12",
"r": "$6,245.97"
},
{
"h": "(b)",
"f": "10,000 / 1.08^20",
"r": "$2,145.48"
},
{
"h": "(c)",
"f": "10,000 / 1.02^6",
"r": "$8,879.71"
}
],
"ans": "(a) $6,245.97; (b) $2,145.48; (c) $8,879.71"
},
{
"id": "4-5",
"ch": 4,
"en": "Your brother has offered to give you either $5000 today or $10,000 in 10 years. If the interest rate is 7% per year, which option is preferable?",
"ru": "Брат даёт $5000 сейчас или $10,000 через 10 лет. Ставка 7%. Что выгоднее?",
"steps": [
{
"h": "Приводим $10,000 к сегодняшнему дню",
"f": "PV = 10,000 / 1.07^10",
"r": "$5,083.49"
},
{
"h": "Сравниваем с $5,000",
"f": "$5,083.49 > $5,000",
"r": "10,000 через 10 лет лучше"
}
],
"ans": "PV = $5,083.49 > $5,000 → лучше $10,000 через 10 лет."
},
{
"id": "4-6",
"ch": 4,
"en": "Consider the following alternatives:\ni. $100 received in one year\nii. $200 received in five years\niii. $300 received in ten years\na. Rank the alternatives from most valuable to least valuable if the interest rate is 10% per year.\nb. What is your ranking if the interest rate is only 5% per year?\nc. What is your ranking if the interest rate is 20% per year?",
"ru": "Варианты: (i) $100 через 1 год, (ii) $200 через 5 лет, (iii) $300 через 10 лет. Расставь по ценности при ставке 10%, 5% и 20%.",
"steps": [
{
"h": "PV каждого варианта",
"f": "PV = C / (1 + r)^n",
"r": ""
},
{
"h": "(a) r = 10%",
"f": "i: 90.91; ii: 124.18; iii: 115.66",
"r": "ii > iii > i"
},
{
"h": "(b) r = 5%",
"f": "i: 95.24; ii: 156.71; iii: 184.17",
"r": "iii > ii > i"
},
{
"h": "(c) r = 20%",
"f": "i: 83.33; ii: 80.38; iii: 48.45",
"r": "i > ii > iii"
}
],
"ans": "(a) 10%: ii > iii > i; (b) 5%: iii > ii > i; (c) 20%: i > ii > iii"
},
{
"id": "4-7",
"ch": 4,
"en": "Suppose you invest $1000 in an account paying 8% interest per year.\na. What is the balance in the account after 3 years? How much of this balance corresponds to “interest on interest”?\nb. What is the balance in the account after 25 years? How much of this balance corresponds to interest on interest?",
"ru": "$1000 под 8% годовых. (a) Сколько будет через 3 года и сколько из этого «проценты на проценты»? (b) То же для 25 лет.",
"steps": [
{
"h": "Баланс через 3 года",
"f": "1,000 × 1.08^3",
"r": "$1,259.71"
},
{
"h": "Простые проценты за 3 года",
"f": "3 × 80 = 240",
"r": "$240"
},
{
"h": "Проценты на проценты (a)",
"f": "1,259.71 − 1,000 − 240",
"r": "$19.71"
},
{
"h": "Баланс через 25 лет",
"f": "1,000 × 1.08^25",
"r": "$6,848.48"
},
{
"h": "Проценты на проценты (b)",
"f": "6,848.48 − 1,000 − 25 × 80",
"r": "$3,848.48"
}
],
"ans": "(a) $1,259.71, проценты на проценты $19.71; (b) $6,848.48, проценты на проценты $3,848.48"
},
{
"id": "4-8",
"ch": 4,
"en": "Your daughter is currently eight years old. You anticipate that she will be going to college in 10 years. You would like to have $100,000 in a savings account to fund her education at that time. If the account promises to pay a fixed interest rate of 3% per year, how much money do you need to put into the account today to ensure that you will have $100,000 in 10 years?",
"ru": "Через 10 лет нужно $100,000 на учёбу дочери. Счёт даёт 3%. Сколько положить сегодня?",
"steps": [
{
"h": "Это приведённая стоимость",
"f": "PV = 100,000 / 1.03^10",
"r": "$74,409.39"
}
],
"ans": "$74,409.39"
},
{
"id": "4-9",
"ch": 4,
"en": "You are thinking of retiring. Your retirement plan will pay you either $250,000 immediately on retirement or $350,000 five years after the date of your retirement. Which alternative should you choose if the interest rate is:\na. 0% per year?\nb. 8% per year?\nc. 20% per year?",
"ru": "Пенсия: $250,000 сразу или $350,000 через 5 лет. Что выбрать при ставке (a) 0%, (b) 8%, (c) 20%?",
"steps": [
{
"h": "Приводим $350,000 к моменту выхода на пенсию",
"f": "PV = 350,000 / (1 + r)^5",
"r": ""
},
{
"h": "(a) r = 0%",
"f": "350,000 / 1.00^5",
"r": "$350,000 > 250,000 → бери 350,000"
},
{
"h": "(b) r = 8%",
"f": "350,000 / 1.08^5",
"r": "$238,204 < 250,000 → бери 250,000"
},
{
"h": "(c) r = 20%",
"f": "350,000 / 1.20^5",
"r": "$140,657 < 250,000 → бери 250,000"
}
],
"ans": "(a) $350,000; (b) $250,000; (c) $250,000"
},
{
"id": "4-10",
"ch": 4,
"en": "Your grandfather put some money in an account for you on the day you were born. You are now 18 years old and are allowed to withdraw the money for the first time. The account currently has $3996 in it and pays an 8% interest rate.\na. How much money would be in the account if you left the money there until your 25th birthday?\nb. What if you left the money until your 65th birthday?\nc. How much money did your grandfather originally put in the account?",
"ru": "Дед положил деньги на счёт в день твоего рождения. Тебе 18, на счёте $3996, ставка 8%. (a) Сколько будет к 25 годам? (b) К 65? (c) Сколько дед положил изначально?",
"steps": [
{
"h": "(a) От 18 до 25 лет — 7 лет",
"f": "3,996 × 1.08^7",
"r": "$6,848.44"
},
{
"h": "(b) От 18 до 65 — 47 лет",
"f": "3,996 × 1.08^47",
"r": "$148,779.12"
},
{
"h": "(c) Назад на 18 лет",
"f": "3,996 / 1.08^18",
"r": "$1,000.00"
}
],
"ans": "(a) $6,848.44; (b) $148,779.12; (c) $1,000.00 (≈ $1,000)"
},
{
"id": "4-11",
"ch": 4,
"en": "Suppose you receive $100 at the end of each year for the next three years.\na. If the interest rate is 8%, what is the present value of these cash flows?\nb. What is the future value in three years of the present value you computed in (a)?\nc. Suppose you deposit the cash flows in a bank account that pays 8% interest per year. What is the balance in the account at the end of each of the next three years (after your deposit is made)? How does the final bank balance compare with your answer in (b)?",
"ru": "$100 в конце каждого года 3 года, ставка 8%. (a) PV? (b) FV этой PV через 3 года? (c) Баланс счёта по годам, если класть деньги под 8%?",
"steps": [
{
"h": "(a) Сумма приведённых платежей",
"f": "100/1.08 + 100/1.08^2 + 100/1.08^3",
"r": "$257.71"
},
{
"h": "(b) Переносим PV на 3 года вперёд",
"f": "257.71 × 1.08^3",
"r": "$324.64"
},
{
"h": "(c) Баланс: год 1 → 100; год 2 → 100 × 1.08 + 100; год 3 → 208 × 1.08 + 100",
"f": "100 → 208 → 324.64",
"r": "$324.64"
},
{
"h": "Сравнение",
"f": "(c) = (b)",
"r": "совпадает"
}
],
"ans": "(a) $257.71; (b) $324.64; (c) 100 → 208 → 324.64, совпадает с (b)"
},
{
"id": "4-12",
"ch": 4,
"en": "You have just received a windfall from an investment you made in a friend’s business. He will be paying you $10,000 at the end of this year, $20,000 at the end of the following year, and $30,000 at the end of the year after that (three years from today). The interest rate is 3.5% per year.\na. What is the present value of your windfall?\nb. What is the future value of your windfall in three years (on the date of the last payment)?",
"ru": "Друг заплатит $10,000, $20,000 и $30,000 в конце годов 1, 2, 3. Ставка 3.5%. (a) PV? (b) FV на год 3?",
"steps": [
{
"h": "(a) Дисконтируем каждый платёж",
"f": "10,000/1.035 + 20,000/1.035^2 + 30,000/1.035^3",
"r": "$55,390.33"
},
{
"h": "(b) Переносим PV на год 3",
"f": "55,390.33 × 1.035^3",
"r": "$61,412.25"
}
],
"ans": "(a) $55,390.33; (b) $61,412.25"
},
{
"id": "4-13",
"ch": 4,
"en": "You have a loan outstanding. It requires making three annual payments at the end of the next three years of $1000 each. Your bank has offered to allow you to skip making the next two payments in lieu of making one large payment at the end of the loan’s term in three years. If the interest rate on the loan is 5%, what final payment will the bank require you to make so that it is indifferent between the two forms of payment?",
"ru": "Три платежа по $1000 в конце лет 1–3. Банк разрешает заменить их одним платежом в год 3. Ставка 5%. Какой платёж в год 3?",
"steps": [
{
"h": "PV трёх платежей",
"f": "1,000/1.05 + 1,000/1.05^2 + 1,000/1.05^3",
"r": "$2,723.25"
},
{
"h": "Переносим на год 3",
"f": "2,723.25 × 1.05^3",
"r": "$3,152.50"
}
],
"ans": "$3,152.50"
},
{
"id": "4-14",
"ch": 4,
"en": "You have been offered a unique investment opportunity. If you invest $10,000 today, you will receive $500 one year from now, $1500 two years from now, and $10,000 ten years from now.\na. What is the NPV of the opportunity if the interest rate is 6% per year? Should you take the opportunity?\nb. What is the NPV of the opportunity if the interest rate is 2% per year? Should you take it now?",
"ru": "Вложить $10,000 сейчас, получить $500 через 1 год, $1500 через 2 года и $10,000 через 10 лет. NPV при (a) 6%, (b) 2%? Брать ли?",
"steps": [
{
"h": "NPV = −10,000 + 500/(1+r) + 1,500/(1+r)^2 + 10,000/(1+r)^10",
"f": "",
"r": ""
},
{
"h": "(a) r = 6%",
"f": "−10,000 + 471.70 + 1,334.99 + 5,583.95",
"r": "−$2,609.36 < 0 → не брать"
},
{
"h": "(b) r = 2%",
"f": "−10,000 + 490.20 + 1,441.75 + 8,203.48",
"r": "$135.43 > 0 → брать"
}
],
"ans": "(a) NPV = −$2,609.36, не брать; (b) NPV = $135.43, брать"
},
{
"id": "4-15",
"ch": 4,
"en": "Marian Plunket owns her own business and is considering an investment. If she undertakes the investment, it will pay $4000 at the end of each of the next three years. The opportunity requires an initial investment of $1000 plus an additional investment at the end of the second year of $5000. What is the NPV of this opportunity if the interest rate is 2% per year? Should Marian take it?",
"ru": "Вложение: −$1000 сейчас, +$4000 в конце лет 1–3, но ещё −$5000 в конце года 2. Ставка 2%. NPV? Делать ли?",
"steps": [
{
"h": "Потоки",
"f": "год 0: −1,000; 1: +4,000; 2: 4,000 − 5,000 = −1,000; 3: +4,000",
"r": ""
},
{
"h": "NPV",
"f": "−1,000 + 4,000/1.02 − 1,000/1.02^2 + 4,000/1.02^3",
"r": "−1,000 + 3,921.57 − 961.17 + 3,769.29"
},
{
"h": "Итог",
"f": "",
"r": "$5,729.69 > 0 → делать"
}
],
"ans": "NPV = $5,729.69 → да, инвестировать"
},
{
"id": "4-16",
"ch": 4,
"en": "Your buddy in mechanical engineering has invented a money machine. The main drawback of the machine is that it is slow. It takes one year to manufacture $100. However, once built, the machine will last forever and will require no maintenance. The machine can be built immediately, but it will cost $1000 to build. Your buddy wants to know if he should invest the money to construct it. If the interest rate is 9.5% per year, what should your buddy do?",
"ru": "Машина печатает $100 в год вечно, стоит $1000, строится сразу. Ставка 9.5%. Строить?",
"steps": [
{
"h": "$100 каждый год вечно — это перпетуитет",
"f": "PV = C / r = 100 / 0.095",
"r": "$1,052.63"
},
{
"h": "NPV",
"f": "1,052.63 − 1,000",
"r": "$52.63 > 0 → строить"
}
],
"ans": "NPV = $52.63 → строить"
},
{
"id": "4-17",
"ch": 4,
"en": "How would your answer to Problem 16 change if the machine takes one year to build?",
"ru": "Как изменится ответ задачи 16, если машину строят год (первые $100 — в год 2)?",
"steps": [
{
"h": "Перпетуитет начинается в году 2 → его PV на год 1",
"f": "PV₁ = 100 / 0.095",
"r": "$1,052.63"
},
{
"h": "Дисконтируем на год назад",
"f": "PV₀ = 1,052.63 / 1.095",
"r": "$961.31"
},
{
"h": "NPV",
"f": "961.31 − 1,000",
"r": "−$38.69 < 0 → не строить"
}
],
"ans": "NPV = −$38.69 → не строить"
},
{
"id": "4-18",
"ch": 4,
"en": "The British government has a consol bond outstanding paying £100 per year forever. Assume the current interest rate is 4% per year.\na. What is the value of the bond immediately after a payment is made?\nb. What is the value of the bond immediately before a payment is made?",
"ru": "Консоль платит £100 в год вечно, ставка 4%. Цена (a) сразу после выплаты, (b) прямо перед выплатой?",
"steps": [
{
"h": "(a) Перпетуитет",
"f": "PV = 100 / 0.04",
"r": "£2,500"
},
{
"h": "(b) Перпетуитет + выплата, которая придёт прямо сейчас",
"f": "100 / 0.04 + 100",
"r": "£2,600"
}
],
"ans": "(a) £2,500; (b) £2,600"
},
{
"id": "4-19",
"ch": 4,
"en": "What is the present value of $1000 paid at the end of each of the next 100 years if the interest rate is 7% per year?",
"ru": "PV $1000 в конце каждого года 100 лет при 7%?",
"steps": [
{
"h": "Аннуитет на 100 лет",
"f": "PV = C/r × (1 − 1/(1+r)^N)",
"r": ""
},
{
"h": "Подставляем",
"f": "1,000/0.07 × (1 − 1/1.07^100)",
"r": "$14,269.25"
}
],
"ans": "$14,269.25"
},
{
"id": "4-20",
"ch": 4,
"en": "You are head of the Schwartz Family Endowment for the Arts. You have decided to fund an arts school in the San Francisco Bay area in perpetuity. Every five years, you will give the school $1 million. The first payment will occur five years from today. If the interest rate is 8% per year, what is the present value of your gift?",
"ru": "Фонд даёт школе $1 млн каждые 5 лет вечно, первый платёж через 5 лет. Ставка 8%. PV подарка?",
"steps": [
{
"h": "Пятилетняя ставка",
"f": "1.08^5 − 1",
"r": "46.93%"
},
{
"h": "Перпетуитет с пятилетним периодом",
"f": "PV = 1,000,000 / 0.46932808",
"r": "$2,130,705.68"
}
],
"ans": "$2,130,705.68 (в решебнике $2,130,833 — арифметическая неточность)"
},
{
"id": "4-21",
"ch": 4,
"en": "When you purchased your house, you took out a 30-year annual-payment mortgage with an interest rate of 6% per year. The annual payment on the mortgage is $12,000. You have just made a payment and have now decided to pay the mortgage off by repaying the outstanding balance. What is the payoff amount if:\na. You have lived in the house for 12 years (so there are 18 years left on the mortgage)?\nb. You have lived in the house for 20 years (so there are 10 years left on the mortgage)?\nc. You have lived in the house for 12 years (so there are 18 years left on the mortgage) and you decide to pay off the mortgage immediately before the twelfth payment is due?",
"ru": "30-летняя ипотека 6%, годовой платёж $12,000. Сколько нужно погасить: (a) после 12 лет (осталось 18), (b) после 20 лет (осталось 10), (c) после 12 лет, но прямо перед 12-м платежом?",
"steps": [
{
"h": "Остаток долга = PV оставшихся платежей (аннуитет)",
"f": "",
"r": ""
},
{
"h": "(a) 18 платежей",
"f": "12,000/0.06 × (1 − 1/1.06^18)",
"r": "$129,931.24"
},
{
"h": "(b) 10 платежей",
"f": "12,000/0.06 × (1 − 1/1.06^10)",
"r": "$88,321.04"
},
{
"h": "(c) Ответ (a) плюс сам 12-й платёж",
"f": "129,931.24 + 12,000",
"r": "$141,931.24"
}
],
"ans": "(a) $129,931.24; (b) $88,321.04; (c) $141,931.24"
},
{
"id": "4-22",
"ch": 4,
"en": "You are 25 years old and decide to start saving for your retirement. You plan to save $5000 at the end of each year (so the first deposit will be one year from now), and will make the last deposit when you retire at age 65. Suppose you earn 8% per year on your retirement savings.\na. How much will you have saved for retirement?\nb. How much will you have saved if you wait until age 35 to start saving (again, with your first deposit at the end of the year)?",
"ru": "Тебе 25, откладываешь $5000 в конце каждого года до 65 лет под 8%. (a) Сколько накопишь? (b) А если начать в 35?",
"steps": [
{
"h": "FV аннуитета",
"f": "FV = C/r × ((1+r)^N − 1)",
"r": ""
},
{
"h": "(a) 40 взносов (с 26 до 65 лет)",
"f": "5,000/0.08 × (1.08^40 − 1)",
"r": "$1,295,282.59"
},
{
"h": "(b) 30 взносов",
"f": "5,000/0.08 × (1.08^30 − 1)",
"r": "$566,416.06"
}
],
"ans": "(a) $1,295,282.59; (b) $566,416.06"
},
{
"id": "4-23",
"ch": 4,
"en": "Your grandmother has been putting $1000 into a savings account on every birthday since your first (that is, when you turned 1). The account pays an interest rate of 3%. How much money will be in the account on your 18th birthday immediately after your grandmother makes the deposit on that birthday?",
"ru": "Бабушка кладёт $1000 на каждый день рождения начиная с 1-го. Ставка 3%. Сколько будет в 18 лет сразу после взноса?",
"steps": [
{
"h": "PV 18 взносов на момент рождения",
"f": "1,000/0.03 × (1 − 1/1.03^18)",
"r": "$13,753.51"
},
{
"h": "Переносим на 18 лет",
"f": "13,753.51 × 1.03^18",
"r": "$23,414.44"
}
],
"ans": "$23,414.44"
},
{
"id": "4-24",
"ch": 4,
"en": "A rich relative has bequeathed you a growing perpetuity. The first payment will occur in a year and will be $1000. Each year after that, you will receive a payment on the anniversary of the last payment that is 8% larger than the last payment. This pattern of payments will go on forever. If the interest rate is 12% per year,\na. What is today’s value of the bequest?\nb. What is the value of the bequest immediately after the first payment is made?",
"ru": "Растущий перпетуитет: первый платёж $1000 через год, рост 8%, ставка 12%. (a) Стоимость сегодня? (b) Сразу после первого платежа?",
"steps": [
{
"h": "Формула",
"f": "PV = C / (r − g)",
"r": ""
},
{
"h": "(a) C = 1,000",
"f": "1,000 / (0.12 − 0.08)",
"r": "$25,000"
},
{
"h": "(b) Следующий платёж уже 1,000 × 1.08",
"f": "1,080 / (0.12 − 0.08)",
"r": "$27,000"
}
],
"ans": "(a) $25,000; (b) $27,000"
},
{
"id": "4-25",
"ch": 4,
"en": "You are thinking of building a new machine that will save you $1000 in the first year. The machine will then begin to wear out so that the savings decline at a rate of 2% per year forever. What is the present value of the savings if the interest rate is 5% per year?",
"ru": "Машина экономит $1000 в первый год, далее экономия падает на 2% в год вечно. Ставка 5%. PV экономии?",
"steps": [
{
"h": "Растущий перпетуитет с g = −2%",
"f": "PV = 1,000 / (0.05 − (−0.02))",
"r": "$14,285.71"
}
],
"ans": "$14,285.71"
},
{
"id": "4-26",
"ch": 4,
"en": "You work for a pharmaceutical company that has developed a new drug. The patent on the drug will last 17 years. You expect that the drug’s profits will be $2 million in its first year and that this amount will grow at a rate of 5% per year for the next 17 years. Once the patent expires, other pharmaceutical companies will be able to produce the same drug and competition will likely drive profits to zero. What is the present value of the new drug if the interest rate is 10% per year?",
"ru": "Патент на 17 лет, прибыль $2 млн в первый год, рост 5% в год. Ставка 10%. PV лекарства?",
"steps": [
{
"h": "Растущий аннуитет на 17 лет",
"f": "PV = C/(r − g) × (1 − ((1+g)/(1+r))^N)",
"r": ""
},
{
"h": "Подставляем",
"f": "2,000,000/(0.10 − 0.05) × (1 − (1.05/1.10)^17)",
"r": "$21,861,455.79"
}
],
"ans": "$21,861,455.79"
},
{
"id": "4-27",
"ch": 4,
"en": "Your oldest daughter is about to start kindergarten at a private school. Tuition is $10,000 per year, payable at the beginning of the school year. You expect to keep your daughter in private school through high school. You expect tuition to increase at a rate of 5% per year over the 13 years of her schooling. What is the present value of the tuition payments if the interest rate is 5% per year? How much would you need to have in the bank now to fund all 13 years of tuition?",
"ru": "Плата за школу $10,000 в начале года, 13 лет, растёт на 5% в год. Ставка 5%. PV платежей?",
"steps": [
{
"h": "Платёж сегодня",
"f": "год 0: 10,000",
"r": "$10,000"
},
{
"h": "Остальные 12 платежей: r = g, формула растущего аннуитета не работает",
"f": "10,000 × 1.05^t / 1.05^t = 10,000",
"r": "каждый = $10,000"
},
{
"h": "PV 12 платежей",
"f": "10,000 × 12",
"r": "$120,000"
},
{
"h": "Итого",
"f": "10,000 + 120,000",
"r": "$130,000"
}
],
"ans": "$130,000"
},
{
"id": "4-28",
"ch": 4,
"en": "A rich aunt has promised you $5000 one year from today. In addition, each year after that, she has promised you a payment (on the anniversary of the last payment) that is 5% larger than the last payment. She will continue to show this generosity for 20 years, giving a total of 20 payments. If the interest rate is 5%, what is her promise worth today?",
"ru": "Тётя: $5000 через год, затем +5% каждый год, всего 20 платежей. Ставка 5%. Сколько стоит обещание сегодня?",
"steps": [
{
"h": "r = g, поэтому каждый платёж в PV одинаков",
"f": "5,000 × 1.05^(t−1) / 1.05^t = 5,000 / 1.05",
"r": "$4,761.90"
},
{
"h": "20 таких платежей",
"f": "5,000 / 1.05 × 20",
"r": "$95,238.10"
}
],
"ans": "$95,238.10"
},
{
"id": "4-29",
"ch": 4,
"en": "You are running a hot Internet company. Analysts predict that its earnings will grow at 30% per year for the next five years. After that, as competition increases, earnings growth is expected to slow to 2% per year and continue at that level forever. Your company has just announced earnings of $1,000,000. What is the present value of all future earnings if the interest rate is 8%? (Assume all cash flows occur at the end of the year.)",
"ru": "Прибыль только что $1 млн, растёт 30% 5 лет, потом 2% вечно. Ставка 8%. PV всей будущей прибыли (в млн)?",
"steps": [
{
"h": "Часть 1: растущий аннуитет 5 лет, C₁ = 1.3",
"f": "1.3/(0.08 − 0.30) × (1 − (1.3/1.08)^5)",
"r": "$9.02 млн"
},
{
"h": "Часть 2: перпетуитет со 6-го года, стоимость на год 5",
"f": "1.3^5 × 1.02 / (0.08 − 0.02)",
"r": "$63.12 млн"
},
{
"h": "Дисконтируем на сегодня",
"f": "63.12 / 1.08^5",
"r": "$42.96 млн"
},
{
"h": "Сумма",
"f": "9.02 + 42.96",
"r": "$51.98 млн"
}
],
"ans": "$51.98 млн"
},
{
"id": "4-30",
"ch": 4,
"en": "Your brother has offered to give you $100, starting next year, and after that growing at 3% for the next 20 years. You would like to calculate the value of this offer by calculating how much money you would need to deposit in the local bank so that the account will generate the same cash flows as he is offering you. Your local bank will guarantee a 6% annual interest rate so long as you have money in the account.\na. How much money will you need to deposit into the account today?\nb. Using an Excel spreadsheet, show explicitly that you can deposit this amount of money into the account, and every year withdraw what your brother has promised, leaving the account with nothing after the last withdrawal.",
"ru": "Брат даёт $100 через год, далее +3% в год, 20 лет. Банк платит 6%. (a) Сколько положить сегодня, чтобы повторить эти потоки?",
"steps": [
{
"h": "Растущий аннуитет",
"f": "100/(0.06 − 0.03) × (1 − (1.03/1.06)^20)",
"r": "$1,456.15"
},
{
"h": "(b) В Excel: остаток × 1.06 − выплата каждый год → к 20-му году ровно 0",
"f": "",
"r": "проверка"
}
],
"ans": "$1,456.15"
},
{
"id": "4-31",
"ch": 4,
"en": "Suppose you currently have $5000 in your savings account, and your bank pays interest at a rate of 0.5% per month. If you make no further deposits or withdrawals, how much will you have in the account in 5 years?",
"ru": "$5000 на счёте, 0.5% в месяц. Сколько через 5 лет?",
"steps": [
{
"h": "Период — месяц, поэтому n = 5 × 12 = 60",
"f": "",
"r": ""
},
{
"h": "FV",
"f": "5,000 × 1.005^60",
"r": "$6,744.25"
}
],
"ans": "$6,744.25"
},
{
"id": "4-32",
"ch": 4,
"en": "Your firm spends $5000 every month on printing and mailing costs, sending statements to customers. If the interest rate is 0.5% per month, what is the present value of eliminating this cost by sending the statements electronically?",
"ru": "Печать и рассылка стоят $5000 в месяц всегда. Ставка 0.5% в месяц. Какова PV экономии при переходе на электронные выписки?",
"steps": [
{
"h": "Месячный перпетуитет",
"f": "PV = 5,000 / 0.005",
"r": "$1,000,000"
}
],
"ans": "$1,000,000"
},
{
"id": "4-33",
"ch": 4,
"en": "You have just entered an MBA program and have decided to pay for your living expenses using a credit card that has no minimum monthly payment.  You intend to charge $1000 per month on the card for the next 21 months. The card carries a monthly interest rate of 1%. How much money will you owe on the card 22 months from now, when you receive your first statement post-graduation?",
"ru": "Тратишь $1000 в месяц по карте 21 месяц, ставка 1% в месяц. Сколько будешь должен через 22 месяца?",
"steps": [
{
"h": "FV аннуитета на дату последнего платежа (мес. 21)",
"f": "1,000/0.01 × (1.01^21 − 1)",
"r": "$23,239.19"
},
{
"h": "Ещё месяц процентов",
"f": "23,239.19 × 1.01",
"r": "$23,471.59"
}
],
"ans": "$23,471.59"
},
{
"id": "4-34",
"ch": 4,
"en": "Your credit card charges an interest rate of 2% per month. You have a current balance of $1000, and want to pay it off. Suppose you can afford to pay off $100 per month. What will your balance be at the end of one year?",
"ru": "Долг по карте $1000, 2% в месяц, платишь $100 в месяц. Какой будет баланс через год?",
"steps": [
{
"h": "FV долга",
"f": "1,000 × 1.02^12",
"r": "$1,268.24"
},
{
"h": "FV платежей",
"f": "100/0.02 × (1.02^12 − 1)",
"r": "$1,341.21"
},
{
"h": "Баланс",
"f": "1,268.24 − 1,341.21",
"r": "−$72.97"
}
],
"ans": "−$72.97: ты переплатишь $72.97"
},
{
"id": "4-35",
"ch": 4,
"en": "You have decided to buy a perpetuity. The bond makes one payment at the end of every year forever and has an interest rate of 5%. If you initially put $1000 into the bond, what is the payment every year?",
"ru": "Перпетуитет за $1000 при ставке 5%. Какая ежегодная выплата?",
"steps": [
{
"h": "P = C / r → C = P × r",
"f": "1,000 × 0.05",
"r": "$50"
}
],
"ans": "$50"
},
{
"id": "4-36",
"ch": 4,
"en": "You are thinking of purchasing a house. The house costs $350,000. You have $50,000 in cash that you can use as a down payment on the house, but you need to borrow the rest of the purchase price. The bank is offering a 30-year mortgage that requires annual payments and has an interest rate of 7% per year. What will your annual payment be if you sign up for this mortgage?",
"ru": "Дом $350,000, взнос $50,000, ипотека 30 лет, годовые платежи, 7%. Годовой платёж?",
"steps": [
{
"h": "Сумма кредита",
"f": "350,000 − 50,000",
"r": "$300,000"
},
{
"h": "Платёж аннуитета",
"f": "C = P / [1/r × (1 − 1/(1+r)^N)]",
"r": ""
},
{
"h": "Подставляем",
"f": "300,000 / [1/0.07 × (1 − 1/1.07^30)]",
"r": "$24,175.92"
}
],
"ans": "$24,175.92"
},
{
"id": "4-37",
"ch": 4,
"en": "You would like to buy the house and take the mortgage described in Problem 36. You can afford to pay only $23,500 per year. The bank agrees to allow you to pay this amount each year, yet still borrow $300,000. At the end of the mortgage (in 30 years), you must make a balloon payment; that is, you must repay the remaining balance on the mortgage. How much will this balloon payment be?",
"ru": "Кредит $300,000 на 30 лет под 7%, платишь только $23,500 в год, в конце — шаровой (balloon) платёж. Какой?",
"steps": [
{
"h": "PV платежей должна равняться кредиту",
"f": "300,000 = 23,500/0.07 × (1 − 1/1.07^30) + X/1.07^30",
"r": ""
},
{
"h": "PV платежей $23,500",
"f": "23,500/0.07 × (1 − 1/1.07^30)",
"r": "$291,612.47"
},
{
"h": "Недостающая часть переносится на год 30",
"f": "X = (300,000 − 291,612.47) × 1.07^30",
"r": "$63,848.03"
}
],
"ans": "$63,848.03"
},
{
"id": "4-38",
"ch": 4,
"en": "You have just made an offer on a new home and are seeking a mortgage. You need to borrow $600,000.\na. The bank offers a 30-year mortgage with fixed monthly payments and an interest rate of 0.5% per month. What is the amount of your monthly payment if you take this loan?\nb. Alternatively, you can get a 15-year mortgage with fixed monthly payments and an interest rate of 0.4% per month. How much would your monthly payments be if you take this loan instead?",
"ru": "Кредит $600,000. (a) 30 лет, месячные платежи, 0.5% в месяц — платёж? (b) 15 лет, 0.4% в месяц — платёж?",
"steps": [
{
"h": "(a) N = 30 × 12 = 360",
"f": "600,000 / [1/0.005 × (1 − 1/1.005^360)]",
"r": "$3,597.30"
},
{
"h": "(b) N = 15 × 12 = 180",
"f": "600,000 / [1/0.004 × (1 − 1/1.004^180)]",
"r": "$4,682.49"
}
],
"ans": "(a) $3,597.30; (b) $4,682.49"
},
{
"id": "4-39",
"ch": 4,
"en": "Suppose you take the 30-year mortgage described in Problem 38 part (a). How much will you still owe on the mortgage after 15 years?",
"ru": "Ипотека из 4-38(a). Сколько ещё будешь должен через 15 лет?",
"steps": [
{
"h": "Платёж из 4-38(a)",
"f": "600,000 / [1/0.005 × (1 − 1/1.005^360)]",
"r": "$3,597.30"
},
{
"h": "Осталось 180 платежей → остаток = их PV",
"f": "3,597.30/0.005 × (1 − 1/1.005^180)",
"r": "$426,293"
},
{
"h": "Доля от исходного долга",
"f": "426,293 / 600,000",
"r": "71% — больше 70%"
}
],
"ans": "$426,293"
},
{
"id": "4-40",
"ch": 4,
"en": "You are thinking about buying a piece of art that costs $50,000. The art dealer is proposing the following deal: He will lend you the money, and you will repay the loan by making the same payment every two years for the next 20 years (i.e., a total of 10 payments). If the interest rate is 4% per year, how much will you have to pay every two years?",
"ru": "Картина $50,000, платежи раз в 2 года 20 лет (10 платежей), ставка 4% годовых. Платёж?",
"steps": [
{
"h": "Двухлетняя ставка",
"f": "1.04^2 − 1",
"r": "8.16%"
},
{
"h": "Платёж аннуитета (10 периодов)",
"f": "50,000 / [1/0.0816 × (1 − 1/1.0816^10)]",
"r": "$7,505.34"
}
],
"ans": "$7,505.34"
},
{
"id": "4-41",
"ch": 4,
"en": "You are saving for retirement. To live comfortably, you decide you will need to save $2 million by the time you are 65. Today is your 30th birthday, and you decide, starting today and continuing on every birthday up to and including your 65th birthday, that you will put the same amount into a savings account. If the interest rate is 5%, how much must you set aside each year to make sure that you will have $2 million in the account on your 65th birthday?",
"ru": "Нужно $2 млн к 65 годам. Сегодня 30-летие; одинаковый взнос каждый день рождения с сегодняшнего по 65-й включительно. Ставка 5%. Взнос?",
"steps": [
{
"h": "PV цели",
"f": "2,000,000 / 1.05^35",
"r": "$362,580.57"
},
{
"h": "PV взносов: сегодня + аннуитет на 35 лет",
"f": "C + C/0.05 × (1 − 1/1.05^35)",
"r": ""
},
{
"h": "Приравниваем",
"f": "C = 362,580.57 / [1/0.05 × (1 − 1/1.05^35) + 1]",
"r": "$20,868.91"
}
],
"ans": "$20,868.91"
},
{
"id": "4-42",
"ch": 4,
"en": "You realize that the plan in Problem 41 has a flaw. Because your income will increase over your lifetime, it would be more realistic to save less now and more later. Instead of putting the same amount aside each year, you decide to let the amount that you set aside grow by 3% per year. Under this plan, how much will you put into the account today? (Recall that you are planning to make the first contribution to the account today.)",
"ru": "Как в 4-41, но взнос растёт на 3% в год. Сколько положить сегодня?",
"steps": [
{
"h": "PV цели",
"f": "2,000,000 / 1.05^35",
"r": "$362,580.57"
},
{
"h": "PV взносов: C сегодня + растущий аннуитет",
"f": "C + C × 1.03/(0.05 − 0.03) × (1 − (1.03/1.05)^35)",
"r": ""
},
{
"h": "Решаем для C",
"f": "C = 362,580.57 / [1.03/0.02 × (1 − (1.03/1.05)^35) + 1]",
"r": "$13,823.91"
}
],
"ans": "$13,823.91"
},
{
"id": "4-43",
"ch": 4,
"en": "You are 35 years old, and decide to save $5000 each year (with the first deposit one year from now), in an account paying 8% interest per year. You will make your last deposit 30 years from now when you retire at age 65. During retirement, you plan to withdraw funds from the account at the end of each year (so your first withdrawal is at age 66). What constant amount will you be able to withdraw each year if you want the funds to last until you are 90?",
"ru": "Тебе 35, откладываешь $5000 в конце года 30 лет под 8%. С 66 до 90 лет снимаешь одинаковую сумму в конце года. Сколько?",
"steps": [
{
"h": "Накопишь к 65",
"f": "5,000/0.08 × (1.08^30 − 1)",
"r": "$566,416.06"
},
{
"h": "Выплаты: 25 лет (66–90)",
"f": "C = FV / [1/0.08 × (1 − 1/1.08^25)]",
"r": "$53,061.16"
}
],
"ans": "$53,061.16"
},
{
"id": "4-44",
"ch": 4,
"en": "You have just turned 30 years old, have just received your MBA, and have accepted your first job. Now you must decide how much money to put into your retirement plan. The plan works as follows: Every dollar in the plan earns 7% per year. You cannot make withdrawals until you retire on your sixty-fifth birthday. After that point, you can make withdrawals as you see fit. You decide that you will plan to live to 100 and work until you turn 65. You estimate that to live comfortably in retirement, you will need $100,000 per year starting at the end of the first year of retirement and ending on your 100th birthday. You will contribute the same amount to the plan at the end of every year that you work. How much do you need to contribute each year to fund your retirement?",
"ru": "Тебе 30, работаешь до 65, взнос в конце каждого года, 7%. С 66 до 100 лет нужно $100,000 в год. Какой ежегодный взнос?",
"steps": [
{
"h": "Пенсия: аннуитет 35 лет, стоимость на год 35",
"f": "100,000/0.07 × (1 − 1/1.07^35)",
"r": "$1,294,767.23"
},
{
"h": "Переводим на сегодня",
"f": "1,294,767.23 / 1.07^35",
"r": "$121,271.70"
},
{
"h": "Взносы: аннуитет 35 лет с той же PV",
"f": "C = 121,271.70 × 0.07 / (1 − 1/1.07^35)",
"r": "$9,366.29"
}
],
"ans": "$9,366.29"
},
{
"id": "4-45",
"ch": 4,
"en": "Problem 44 is not very realistic because most retirement plans do not allow you to specify a fixed amount to contribute every year. Instead, you are required to specify a fixed percentage of your salary that you want to contribute. Assume that your starting salary is $75,000 per year and it will grow 2% per year until you retire. Assuming everything else stays the same as in Problem 45, what percentage of your income do you need to contribute to the plan every year to fund the same retirement income?",
"ru": "Как в 4-44, но взнос — доля f от зарплаты: $75,000, растёт на 2%. Какая доля нужна?",
"steps": [
{
"h": "PV пенсии (из 4-44)",
"f": "",
"r": "$121,271.70"
},
{
"h": "PV взносов — растущий аннуитет",
"f": "75,000f/(0.07 − 0.02) × (1 − (1.02/1.07)^35)",
"r": ""
},
{
"h": "Решаем для f",
"f": "f = 121,271.70 × 0.05 / [75,000 × (1 − (1.02/1.07)^35)]",
"r": "9.948%"
}
],
"ans": "9.948% ≈ 10% зарплаты (первый взнос ≈ $7,500)"
},
{
"id": "4-46",
"ch": 4,
"en": "You have an investment opportunity that requires an initial investment of $5000 today and will pay $6000 in one year. What is the IRR of this opportunity?",
"ru": "Вложить $5000 сегодня, получить $6000 через год. IRR?",
"steps": [
{
"h": "IRR решает 5,000 = 6,000/(1 + r)",
"f": "r = 6,000/5,000 − 1",
"r": "20%"
}
],
"ans": "20%"
},
{
"id": "4-47",
"ch": 4,
"en": "Suppose you invest $2000 today and receive $10,000 in five years.\na. What is the IRR of this opportunity?\nb. Suppose another investment opportunity also requires $2000 upfront, but pays an equal amount at the end of each year for the next five years. If this investment has the same IRR as the first one, what is the amount you will receive each year?",
"ru": "(a) Вложить $2000, получить $10,000 через 5 лет — IRR? (b) Другой проект: $2000 сейчас и равные выплаты 5 лет с тем же IRR — сколько в год?",
"steps": [
{
"h": "(a) IRR",
"f": "(10,000/2,000)^(1/5) − 1",
"r": "37.97%"
},
{
"h": "(b) Аннуитет с той же ставкой",
"f": "X = 2,000 / [1/0.3797 × (1 − 1/1.3797^5)]",
"r": "$949.28"
}
],
"ans": "(a) 37.97%; (b) $949.28"
},
{
"id": "4-48",
"ch": 4,
"en": "You are shopping for a car and read the following advertisement in the newspaper: “Own a new Spitfire! No money down. Four annual payments of just $10,000.” You have shopped around and know that you can buy a Spitfire for cash for $32,500. What is the interest rate the dealer is advertising (what is the IRR of the loan in the advertisement)? Assume that you must make the annual payments at the end of each year.",
"ru": "Машина стоит $32,500 наличными, или 4 годовых платежа по $10,000. Какую ставку (IRR) предлагает дилер?",
"steps": [
{
"h": "NPV = 0",
"f": "−32,500 + 10,000/r × (1 − 1/(1+r)^4) = 0",
"r": ""
},
{
"h": "Решаем подбором / RATE(4, 10000, −32500)",
"f": "",
"r": "8.86%"
}
],
"ans": "8.86%"
},
{
"id": "4-49",
"ch": 4,
"en": "A local bank is running the following advertisement in the newspaper: “For just $1000 we will pay you $100 forever!” The fine print in the ad says that for a $1000 deposit, the bank will pay $100 every year in perpetuity, starting one year after the deposit is made. What interest rate is the bank advertising (what is the IRR of this investment)?",
"ru": "Банк: «Дай $1000, будем платить $100 вечно». Какой IRR?",
"steps": [
{
"h": "Перпетуитет: NPV = 0",
"f": "100/r − 1,000 = 0",
"r": ""
},
{
"h": "Решаем",
"f": "r = 100/1,000",
"r": "10%"
}
],
"ans": "10%"
},
{
"id": "4-50",
"ch": 4,
"en": "You are considering purchasing a warehouse. The cost to purchase the warehouse is $500,000. Renting the equivalent space costs $20,000 per year. If the annual interest rate is 6%, at what rate must rental cost increase each year to make the cost of renting comparable to purchasing?",
"ru": "Склад стоит $500,000, аренда $20,000 в год. Ставка 6%. С какой скоростью должна расти аренда, чтобы аренда и покупка были равны?",
"steps": [
{
"h": "Аренда — растущий перпетуитет",
"f": "500,000 = 20,000/(0.06 − g)",
"r": ""
},
{
"h": "Решаем для g",
"f": "g = 6% − 20,000/500,000",
"r": "2%"
}
],
"ans": "2% в год"
},
{
"id": "4-51",
"ch": 4,
"en": "The Tillamook County Creamery Association manufactures Tillamook Cheddar Cheese. It markets this cheese in four varieties: aged 2 months, 9 months, 15 months, and 2 years. At the shop in the dairy, it sells 2 pounds of each variety for the following prices: $7.95, $9.49, $10.95, and $11.95, respectively. Consider the cheese maker’s decision whether to continue to age a particular 2-pound block of cheese. At 2 months, he can either sell the cheese immediately or let it age further. If he sells it now, he will receive $7.95 immediately. If he ages the cheese, he must give up the $7.95 today to receive a higher amount in the future. What is the IRR (expressed in percent per month) of the investment of giving up $79.50 today by choosing to store 20 pounds of cheese that is currently 2 months old and instead selling 10 pounds of this cheese when it has aged 9 months, 6 pounds when it has aged 15 months, and the remaining 4 pounds when it has aged 2 years?",
"ru": "Сыр: продать 20 фунтов 2-месячного сыра за $79.50 сейчас или 10 фунтов в 9 мес. ($47.45), 6 фунтов в 15 мес. ($32.85), 4 фунта в 24 мес. ($23.90). IRR в месяц?",
"steps": [
{
"h": "Время от сегодня (сыру 2 мес.)",
"f": "7, 13 и 22 месяца",
"r": ""
},
{
"h": "NPV = 0",
"f": "−79.50 + 47.45/(1+r)^7 + 32.85/(1+r)^13 + 23.90/(1+r)^22 = 0",
"r": ""
},
{
"h": "Решаем подбором / в Excel",
"f": "",
"r": "2.29% в месяц"
}
],
"ans": "2.29% в месяц"
},
{
"id": "4-A.1",
"ch": 4,
"en": "Your grandmother bought an annuity from Rock Solid Life Insurance Company for $200,000 when she retired. In exchange for the $200,000, Rock Solid will pay her $25,000 per year until she dies. The interest rate is 5%. How long must she live after the day she retired to come out ahead (that is, to get more in value than what she paid in)?",
"ru": "Бабушка заплатила $200,000, получает $25,000 в год пожизненно. Ставка 5%. Сколько лет надо прожить, чтобы выиграть?",
"steps": [
{
"h": "NPV = 0",
"f": "−200,000 + 25,000/0.05 × (1 − 1/1.05^N) = 0",
"r": ""
},
{
"h": "Упрощаем",
"f": "1/1.05^N = 1 − 200,000 × 0.05/25,000 = 0.6",
"r": ""
},
{
"h": "Логарифмируем",
"f": "N = −ln 0.6 / ln 1.05",
"r": "10.5 года"
}
],
"ans": "≈ 10.5 года — если проживёт дольше, выигрывает"
},
{
"id": "4-A.2",
"ch": 4,
"en": "You are thinking of making an investment in a new plant. The plant will generate revenues of $1 million per year for as long as you maintain it. You expect that the maintenance cost will start at $50,000 per year and will increase 5% per year thereafter. Assume that all revenue and maintenance costs occur at the end of the year. You intend to run the plant as long as it continues to make a positive cash flow (as long as the cash generated by the plant exceeds the maintenance costs). The plant can be built and become operational immediately. If the plant costs $10 million to build, and the interest rate is 6% per year, should you invest in the plant?",
"ru": "Завод: выручка $1 млн в год, обслуживание $50,000 и растёт на 5%. Работает, пока поток > 0. Стоит $10 млн, ставка 6%. Строить?",
"steps": [
{
"h": "Когда закрыть: 1,000,000 < 50,000 × 1.05^(N−1)",
"f": "N > ln 20 / ln 1.05 + 1",
"r": "62.4 → последний год 62"
},
{
"h": "PV выручки (аннуитет 62 года)",
"f": "1,000,000/0.06 × (1 − 1/1.06^62)",
"r": "$16,217,006"
},
{
"h": "PV затрат (растущий аннуитет)",
"f": "−50,000/(0.06 − 0.05) × (1 − (1.05/1.06)^62)",
"r": "−$2,221,932"
},
{
"h": "NPV",
"f": "16,217,006 −2,221,932 − 10,000,000",
"r": "$3,995,074 > 0 → строить"
}
],
"ans": "NPV = $3,995,074 → строить"
},
{
"id": "6-1",
"ch": 6,
"en": "A 30-year bond with a face value of $1000 has a coupon rate of 5.5%, with semiannual payments.\na. What is the coupon payment for this bond?\nb. Draw the cash flows for the bond on a timeline.",
"ru": "30-летняя облигация, номинал $1000, купон 5.5%, выплаты раз в полгода. (a) Купонный платёж? (b) Таймлайн?",
"steps": [
{
"h": "Купон = ставка × номинал / число выплат в год",
"f": "0.055 × 1,000 / 2",
"r": "$27.50"
},
{
"h": "Таймлайн в полугодиях: 60 периодов",
"f": "периоды 1…59: 27.50; период 60: 27.50 + 1,000",
"r": ""
}
],
"ans": "(a) $27.50; (b) $27.50 в периоды 1–60 плюс $1,000 в период 60"
},
{
"id": "6-2",
"ch": 6,
"en": "Assume that a bond will make payments every six months as shown on the following timeline (using six-month periods):\na. What is the maturity of the bond (in years)?\nb. What is the coupon rate (in percent)?\nc. What is the face value?",
"ru": "Облигация платит $20 каждые полгода 20 периодов и $1000 в конце. (a) Срок в годах? (b) Купонная ставка? (c) Номинал?",
"table": [
[
"Период",
"0",
"1",
"2",
"3",
"…",
"20"
],
[
"CF",
"",
"$20",
"$20",
"$20",
"…",
"$20 + $1,000"
]
],
"steps": [
{
"h": "(a) 20 полугодий",
"f": "20 / 2",
"r": "10 лет"
},
{
"h": "(b) Купонная ставка годовая",
"f": "20/1,000 × 2",
"r": "4%"
},
{
"h": "(c) Последний платёж сверх купона",
"f": "",
"r": "$1,000"
}
],
"ans": "(a) 10 лет; (b) 4%; (c) $1,000"
},
{
"id": "6-3",
"ch": 6,
"en": "The following table summarizes prices of various default-free, zero-coupon bonds (expressed as a percentage of face value):\na. Compute the yield to maturity for each bond.\nb. Plot the zero-coupon yield curve (for the first five years).\nc. Is the yield curve upward sloping, downward sloping, or flat?",
"ru": "Цены бескупонных облигаций (% от номинала): 1 год 95.51, 2 года 91.05, 3 года 86.38, 4 года 81.65, 5 лет 76.51. (a) YTM каждой? (b) Кривая доходности. (c) Её наклон?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"Цена (% номинала)",
"95.51",
"91.05",
"86.38",
"81.65",
"76.51"
]
],
"steps": [
{
"h": "Формула YTM бескупонной",
"f": "1 + YTMₙ = (FV/P)^(1/n)",
"r": ""
},
{
"h": "1 год(а)",
"f": "(100/95.51)^(1/1) − 1",
"r": "4.70%"
},
{
"h": "2 год(а)",
"f": "(100/91.05)^(1/2) − 1",
"r": "4.80%"
},
{
"h": "3 год(а)",
"f": "(100/86.38)^(1/3) − 1",
"r": "5.00%"
},
{
"h": "4 год(а)",
"f": "(100/81.65)^(1/4) − 1",
"r": "5.20%"
},
{
"h": "5 год(а)",
"f": "(100/76.51)^(1/5) − 1",
"r": "5.50%"
},
{
"h": "(c) Доходность растёт со сроком",
"f": "",
"r": "кривая восходящая"
}
],
"ans": "(a) 4.70%, 4.80%, 5.00%, 5.20%, 5.50%; (c) восходящая"
},
{
"id": "6-4",
"ch": 6,
"en": "Suppose the current zero-coupon yield curve for risk-free bonds is as follows:\na. What is the price per $100 face value of a two-year, zero-coupon, risk-free bond?\nb. What is the price per $100 face value of a four-year, zero-coupon, risk-free bond?\nc. What is the risk-free interest rate for a five-year maturity?",
"ru": "Кривая бескупонной доходности: 1 год 5.00%, 2 года 5.50%, 3 года 5.75%, 4 года 5.95%, 5 лет 6.05%. (a) Цена 2-летней бескупонной на $100? (b) 4-летней? (c) Безрисковая ставка на 5 лет?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"5.00%",
"5.50%",
"5.75%",
"5.95%",
"6.05%"
]
],
"steps": [
{
"h": "(a) P = 100 / (1 + YTM₂)^2",
"f": "100 / 1.055^2",
"r": "$89.85"
},
{
"h": "(b)",
"f": "100 / 1.0595^4",
"r": "$79.36"
},
{
"h": "(c) Читаем из кривой",
"f": "",
"r": "6.05%"
}
],
"ans": "(a) $89.85; (b) $79.36; (c) 6.05%"
},
{
"id": "6-5",
"ch": 6,
"en": "In the Global Financial Crisis box in Section 6.1, Bloomberg.com reported that the three-month Treasury bill sold for a price of $100.002556 per $100 face value. What is the yield to maturity of this bond, expressed as an EAR?",
"ru": "3-месячный T-bill продавался за $100.002556 за $100 номинала. YTM в виде EAR?",
"steps": [
{
"h": "За 3 месяца: 100/100.002556 − 1, в году 4 таких периода",
"f": "(100/100.002556)^4 − 1",
"r": "−0.01022%"
}
],
"ans": "−0.01022% (отрицательная доходность)"
},
{
"id": "6-6",
"ch": 6,
"en": "Suppose a 10-year, $1000 bond with an 8% coupon rate and semiannual coupons is trading for a price of $1034.74.\na. What is the bond’s yield to maturity (expressed as an APR with semiannual compounding)?\nb. If the bond’s yield to maturity changes to 9% APR, what will the bond’s price be?",
"ru": "10-летняя облигация $1000, купон 8% раз в полгода, цена $1034.74. (a) YTM (APR)? (b) Цена при YTM 9%?",
"steps": [
{
"h": "Купон за полгода, периодов",
"f": "1,000 × 8%/2 = 40; N = 20",
"r": ""
},
{
"h": "(a) Ставка за полгода: RATE(20, 40, −1034.74, 1000)",
"f": "1,034.74 = 40/(1+y) + … + 1,040/(1+y)^20",
"r": "3.75%"
},
{
"h": "YTM в годовых (APR)",
"f": "3.75% × 2",
"r": "7.50%"
},
{
"h": "(b) 9% / 2 = 4.5% за полгода",
"f": "40/0.045 × (1 − 1/1.045^20) + 1,000/1.045^20",
"r": "$934.96"
}
],
"ans": "(a) 7.50%; (b) $934.96"
},
{
"id": "6-7",
"ch": 6,
"en": "Suppose a five-year, $1000 bond with annual coupons has a price of $900 and a yield to maturity of 6%. What is the bond’s coupon rate?",
"ru": "5-летняя облигация $1000, годовые купоны, цена $900, YTM 6%. Купонная ставка?",
"steps": [
{
"h": "900 = C/1.06 + … + (C + 1,000)/1.06^5",
"f": "",
"r": ""
},
{
"h": "PV номинала",
"f": "1,000 / 1.06^5",
"r": "$747.26"
},
{
"h": "Купон",
"f": "C = (900 − 747.26) / [1/0.06 × (1 − 1/1.06^5)]",
"r": "$36.26"
},
{
"h": "Купонная ставка",
"f": "36.26 / 1,000",
"r": "3.626%"
}
],
"ans": "C = $36.26 → купонная ставка 3.626%"
},
{
"id": "6-8",
"ch": 6,
"en": "The prices of several bonds with face values of $1000 are summarized in the following table:\nFor each bond, state whether it trades at a discount, at par, or at a premium.",
"ru": "Цены облигаций (номинал $1000): A $972.50, B $1040.75, C $1150.00, D $1000.00. Дисконт, номинал или премия?",
"table": [
[
"Облигация",
"A",
"B",
"C",
"D"
],
[
"Цена",
"$972.50",
"$1,040.75",
"$1,150.00",
"$1,000.00"
]
],
"steps": [
{
"h": "Цена < номинала → дисконт",
"f": "A: 972.50 < 1,000",
"r": "дисконт"
},
{
"h": "Цена > номинала → премия",
"f": "B: 1,040.75; C: 1,150.00",
"r": "премия"
},
{
"h": "Цена = номиналу",
"f": "D: 1,000",
"r": "по номиналу"
}
],
"ans": "A — дисконт, B и C — премия, D — по номиналу"
},
{
"id": "6-9",
"ch": 6,
"en": "Explain why the yield of a bond that trades at a discount exceeds the bond’s coupon rate.",
"ru": "Почему YTM облигации, торгующейся с дисконтом, выше её купонной ставки?",
"steps": [
{
"h": "Доход дисконтной облигации = купоны + прирост от цены до номинала",
"f": "",
"r": ""
},
{
"h": "Поэтому общая доходность больше одних купонов",
"f": "YTM > купонная ставка",
"r": ""
}
],
"ans": "Инвестор получает купоны и ещё разницу между номиналом и (более низкой) ценой, поэтому YTM > купонной ставки."
},
{
"id": "6-10",
"ch": 6,
"en": "Suppose a seven-year, $1000 bond with an 8% coupon rate and semiannual coupons is trading with a yield to maturity of 6.75%.\na. Is this bond currently trading at a discount, at par, or at a premium? Explain.\nb. If the yield to maturity of the bond rises to 7% (APR with semiannual compounding), what price will the bond trade for?",
"ru": "7-летняя облигация $1000, купон 8% раз в полгода, YTM 6.75%. (a) Дисконт/номинал/премия? (b) Цена при YTM 7%?",
"steps": [
{
"h": "(a) YTM 6.75% < купона 8%",
"f": "",
"r": "премия"
},
{
"h": "(b) 14 полугодий, купон 40, ставка 3.5%",
"f": "40/0.035 × (1 − 1/1.035^14) + 1,000/1.035^14",
"r": "$1,054.60"
}
],
"ans": "(a) премия; (b) $1,054.60"
},
{
"id": "6-11",
"ch": 6,
"en": "Suppose that General Motors Acceptance Corporation issued a bond with 10 years until maturity, a face value of $1000, and a coupon rate of 7% (annual payments). The yield to maturity on this bond when it was issued was 6%.\na. What was the price of this bond when it was issued?\nb. Assuming the yield to maturity remains constant, what is the price of the bond immediately before it makes its first coupon payment?\nc. Assuming the yield to maturity remains constant, what is the price of the bond immediately after it makes its first coupon payment?",
"ru": "10-летняя облигация $1000, купон 7% (годовой), YTM 6%. Цена (a) при выпуске, (b) прямо перед первым купоном, (c) сразу после?",
"steps": [
{
"h": "(a) 10 купонов по 70 + номинал",
"f": "70/0.06 × (1 − 1/1.06^10) + 1,000/1.06^10",
"r": "$1,073.60"
},
{
"h": "(b) Купон 70 сейчас + 9 оставшихся лет",
"f": "70 + 70/0.06 × (1 − 1/1.06^9) + 1,000/1.06^9",
"r": "$1,138.02"
},
{
"h": "(c) Купон уже выплачен",
"f": "70/0.06 × (1 − 1/1.06^9) + 1,000/1.06^9",
"r": "$1,068.02"
}
],
"ans": "(a) $1,073.60; (b) $1,138.02; (c) $1,068.02"
},
{
"id": "6-12",
"ch": 6,
"en": "Suppose you purchase a 10-year bond with 6% annual coupons. You hold the bond for four years, and sell it immediately after receiving the fourth coupon. If the bond’s yield to maturity was 5% when you purchased and sold the bond,\na. What cash flows will you pay and receive from your investment in the bond per $100 face value?\nb. What is the internal rate of return of your investment?",
"ru": "10-летняя облигация, купон 6%, YTM 5% при покупке и при продаже через 4 года (сразу после 4-го купона). (a) Потоки на $100 номинала? (b) IRR?",
"steps": [
{
"h": "Цена покупки: PV(0.05, 10, 6, 100)",
"f": "6/0.05 × (1 − 1/1.05^10) + 100/1.05^10",
"r": "$107.72"
},
{
"h": "Цена продажи: осталось 6 лет",
"f": "6/0.05 × (1 − 1/1.05^6) + 100/1.05^6",
"r": "$105.08"
},
{
"h": "Потоки",
"f": "−107.72; 6; 6; 6; 6 + 105.08",
"r": ""
},
{
"h": "(b) IRR = RATE(4, 6, −107.72, 105.08)",
"f": "YTM не изменилась → IRR = YTM",
"r": "5%"
}
],
"ans": "(a) −$107.72, $6, $6, $6, $111.08; (b) IRR = 5%"
},
{
"id": "6-13",
"ch": 6,
"en": "Consider the following bonds:\na. What is the percentage change in the price of each bond if its yield to maturity falls from 6% to 5%?\nb. Which of the bonds A–D is most sensitive to a 1% drop in interest rates from 6% to 5% and why? Which bond is least sensitive? Provide an intuitive explanation for your answer.",
"ru": "Облигации (номинал $100, годовые купоны): A — 0%, 15 лет; B — 0%, 10 лет; C — 4%, 15 лет; D — 8%, 10 лет. (a) % изменение цены, если YTM падает с 6% до 5%? (b) Какая самая/наименее чувствительная?",
"table": [
[
"Облигация",
"A",
"B",
"C",
"D"
],
[
"Купон (годовой)",
"0%",
"0%",
"4%",
"8%"
],
[
"Срок, лет",
"15",
"10",
"15",
"10"
]
],
"steps": [
{
"h": "Цена облигации",
"f": "P = купон × аннуитет + 100/(1+y)^N",
"r": ""
},
{
"h": "% изменение",
"f": "(P при 5% − P при 6%) / P при 6%",
"r": ""
},
{
"h": "A: купон 0%, 15 лет",
"f": "41.73 → 48.10",
"r": "+15.28%"
},
{
"h": "B: купон 0%, 10 лет",
"f": "55.84 → 61.39",
"r": "+9.94%"
},
{
"h": "C: купон 4%, 15 лет",
"f": "80.58 → 89.62",
"r": "+11.23%"
},
{
"h": "D: купон 8%, 10 лет",
"f": "114.72 → 123.17",
"r": "+7.36%"
},
{
"h": "(b) Самая чувствительная — A (длинная, без купонов); наименее — D",
"f": "",
"r": "A max, D min"
}
],
"ans": "(a) A 15.28%, B 9.94%, C 11.23%, D 7.36%; (b) A самая чувствительная, D — наименее"
},
{
"id": "6-14",
"ch": 6,
"en": "Suppose you purchase a 30-year, zero-coupon bond with a yield to maturity of 6%. You hold the bond for five years before selling it.\na. If the bond’s yield to maturity is 6% when you sell it, what is the internal rate of return of your investment?\nb. If the bond’s yield to maturity is 7% when you sell it, what is the internal rate of return of your investment?\nc. If the bond’s yield to maturity is 5% when you sell it, what is the internal rate of return of your investment?\nd. Even if a bond has no chance of default, is your investment risk free if you plan to sell it before it matures? Explain.",
"ru": "30-летняя бескупонная облигация, YTM 6%. Держишь 5 лет. IRR, если при продаже YTM = (a) 6%, (b) 7%, (c) 5%? (d) Без риска ли это?",
"steps": [
{
"h": "Цена покупки",
"f": "100 / 1.06^30",
"r": "$17.41"
},
{
"h": "(a) Продажа при YTM 6%: 100/1.06^25 = 23.30",
"f": "(23.30/17.41)^(1/5) − 1",
"r": "6.00%"
},
{
"h": "(b) Продажа при YTM 7%: 100/1.07^25 = 18.42",
"f": "(18.42/17.41)^(1/5) − 1",
"r": "1.13%"
},
{
"h": "(c) Продажа при YTM 5%: 100/1.05^25 = 29.53",
"f": "(29.53/17.41)^(1/5) − 1",
"r": "11.15%"
},
{
"h": "(d) Даже без дефолта цена при продаже зависит от будущей YTM",
"f": "",
"r": "есть процентный риск"
}
],
"ans": "(a) 6.00%; (b) 1.13%; (c) 11.15%; (d) нет — есть риск изменения ставок"
},
{
"id": "6-15",
"ch": 6,
"en": "Suppose you purchase a 30-year Treasury bond with a 5% annual coupon, initially trading at par. In 10 years’ time, the bond’s yield to maturity has risen to 7% (EAR).\na. If you sell the bond now, what internal rate of return will you have earned on your investment in the bond?\nb. If instead you hold the bond to maturity, what internal rate of return will you earn on your investment in the bond?\nc. Is comparing the IRRs in (a) versus (b) a useful way to evaluate the decision to sell the bond? Explain.",
"ru": "30-летняя облигация, купон 5%, куплена по номиналу. Через 10 лет YTM выросла до 7%. (a) IRR, если продать сейчас? (b) Если держать до погашения? (c) Полезно ли сравнивать?",
"steps": [
{
"h": "Цена сейчас: осталось 20 лет при 7%",
"f": "5/0.07 × (1 − 1/1.07^20) + 100/1.07^20",
"r": "$78.81"
},
{
"h": "(a) Потоки: −100; 5 × 10 лет; + цена в год 10",
"f": "IRR(−100, 5, …, 5 + 78.81)",
"r": "3.17%"
},
{
"h": "(b) Держим до конца — получаем YTM при покупке",
"f": "",
"r": "5%"
},
{
"h": "(c) Нет: не продавая, ты получаешь 7% на $78.81 дальше",
"f": "",
"r": "сравнивать IRR нельзя"
}
],
"ans": "(a) 3.17%; (b) 5%; (c) нет — оставив облигацию, ты получаешь 7% на $78.81"
},
{
"id": "6-16",
"ch": 6,
"en": "Suppose the current yield on a one-year, zero coupon bond is 3%, while the yield on a five-year, zero coupon bond is 5%. Neither bond has any risk of default. Suppose you plan to invest for one year. You will earn more over the year by investing in the five-year bond as long as its yield does not rise above what level?",
"ru": "1-летняя бескупонная — 3%, 5-летняя — 5%. Инвестируешь на 1 год. До какого уровня может вырасти доходность 5-летней, чтобы она всё ещё была выгоднее?",
"steps": [
{
"h": "Цена сейчас и через год (осталось 4 года)",
"f": "p₀ = 1/1.05^5; p₁ = 1/(1 + y)^4",
"r": ""
},
{
"h": "Безразличие: p₁/p₀ − 1 = 3%",
"f": "1.05^5 / (1 + y)^4 = 1.03",
"r": ""
},
{
"h": "Решаем",
"f": "y = 1.05^(5/4) / 1.03^(1/4) − 1",
"r": "5.51%"
}
],
"ans": "5.51%"
},
{
"id": "6-17",
"ch": 6,
"en": "What is the price today of a two-year, default-free security with a face value of $1000 and an annual coupon rate of 6%? Does this bond trade at a discount, at par, or at a premium?",
"ru": "(Кривая: 1 год 4.0%, 2 — 4.3%, 3 — 4.5%, 4 — 4.7%, 5 — 4.8%.) Цена 2-летней облигации $1000 с купоном 6%? Дисконт/номинал/премия?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"4.3%",
"4.5%",
"4.7%",
"4.8%"
]
],
"steps": [
{
"h": "Каждый поток дисконтируем своей ставкой",
"f": "60/1.04 + 1,060/1.043^2",
"r": "$1,032.09"
},
{
"h": "Купон 6% выше всех ставок",
"f": "",
"r": "премия"
}
],
"ans": "$1,032.09, премия"
},
{
"id": "6-18",
"ch": 6,
"en": "What is the price of a five-year, zero-coupon, default-free security with a face value of $1000?",
"ru": "(Та же кривая.) Цена 5-летней бескупонной облигации $1000?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"4.3%",
"4.5%",
"4.7%",
"4.8%"
]
],
"steps": [
{
"h": "P = FV / (1 + YTM₅)^5",
"f": "1,000 / 1.048^5",
"r": "$791.03"
}
],
"ans": "$791.03"
},
{
"id": "6-19",
"ch": 6,
"en": "What is the price of a three-year, default-free security with a face value of $1000 and an annual coupon rate of 4%? What is the yield to maturity for this bond?",
"ru": "(Та же кривая.) Цена 3-летней облигации $1000 с купоном 4%? Её YTM?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"4.3%",
"4.5%",
"4.7%",
"4.8%"
]
],
"steps": [
{
"h": "Цена",
"f": "40/1.04 + 40/1.043^2 + 1,040/1.045^3",
"r": "$986.58"
},
{
"h": "YTM: одна ставка для всех потоков",
"f": "986.58 = 40/(1+y) + 40/(1+y)^2 + 1,040/(1+y)^3",
"r": "4.488%"
}
],
"ans": "$986.58; YTM = 4.488%"
},
{
"id": "6-20",
"ch": 6,
"en": "What is the maturity of a default-free security with annual coupon payments and a yield to maturity of 4%? Why?",
"ru": "(Та же кривая.) Какой срок у безрисковой купонной облигации с YTM 4%? Почему?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"4.3%",
"4.5%",
"4.7%",
"4.8%"
]
],
"steps": [
{
"h": "YTM купонной облигации — средневзвешенное бескупонных ставок",
"f": "4.0% есть только у 1-летней",
"r": ""
},
{
"h": "Иначе был бы арбитраж",
"f": "",
"r": "срок 1 год"
}
],
"ans": "1 год — иначе был бы арбитраж"
},
{
"id": "6-21",
"ch": 6,
"en": "Consider a four-year, default-free security with annual coupon payments and a face value of $1000 that is issued at par. What is the coupon rate of this bond?",
"ru": "(Та же кривая.) 4-летняя облигация $1000, выпущена по номиналу. Купонная ставка?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"4.3%",
"4.5%",
"4.7%",
"4.8%"
]
],
"steps": [
{
"h": "Цена = номинал",
"f": "1,000 = C × (1/1.04 + 1/1.043^2 + 1/1.045^3 + 1/1.047^4) + 1,000/1.047^4",
"r": ""
},
{
"h": "Решаем для C",
"f": "C = (1,000 − 832.17) / 3.5893",
"r": "$46.76"
}
],
"ans": "C = $46.76 → 4.676%"
},
{
"id": "6-22",
"ch": 6,
"en": "Consider a five-year, default-free bond with annual coupons of 5% and a face value of $1000.\na. Without doing any calculations, determine whether this bond is trading at a premium or at a discount. Explain.\nb. What is the yield to maturity on this bond?\nc. If the yield to maturity on this bond increased to 5.2%, what would the new price be?",
"ru": "(Та же кривая.) 5-летняя облигация $1000, купон 5%. (a) Премия или дисконт без расчётов? (b) YTM? (c) Цена при YTM 5.2%?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"4.3%",
"4.5%",
"4.7%",
"4.8%"
]
],
"steps": [
{
"h": "(a) Все ставки ниже 5% → YTM < купона",
"f": "",
"r": "премия"
},
{
"h": "(b) Цена",
"f": "50/1.04 + 50/1.043^2 + 50/1.045^3 + 50/1.047^4 + 1,050/1.048^5",
"r": "$1,010.05"
},
{
"h": "YTM",
"f": "1,010.05 = 50/(1+y) + … + 1,050/(1+y)^5",
"r": "4.77%"
},
{
"h": "(c) При 5.2%",
"f": "50/0.052 × (1 − 1/1.052^5) + 1,000/1.052^5",
"r": "$991.39"
}
],
"ans": "(a) премия; (b) 4.77%; (c) $991.39"
},
{
"id": "6-23",
"ch": 6,
"en": "Prices of zero-coupon, default-free securities with face values of $1000 are summarized in the following table:\nSuppose you observe that a three-year, default-free security with an annual coupon rate of 10% and a face value of $1000 has a price today of $1183.50. Is there an arbitrage opportunity? If so, show specifically how you would take advantage of this opportunity. If not, why not?",
"ru": "Бескупонные $1000: 1 год $970.87, 2 года $938.95, 3 года $904.56. 3-летняя облигация с купоном 10% стоит $1183.50. Есть ли арбитраж?",
"table": [
[
"Срок, лет",
"1",
"2",
"3"
],
[
"Цена",
"$970.87",
"$938.95",
"$904.56"
]
],
"steps": [
{
"h": "Бескупонные ставки",
"f": "(1,000/P)^(1/n) − 1",
"r": "3.0%, 3.2%, 3.4%"
},
{
"h": "Справедливая цена купонной",
"f": "100/1.03 + 100/1.032^2 + 1,100/1.034^3",
"r": "$1,186.00"
},
{
"h": "Рыночная цена ниже",
"f": "1,183.50 < 1,186.00",
"r": "арбитраж есть"
},
{
"h": "Купить 10 купонных, продать (short) 1 одногодичную, 1 двухлетнюю и 11 трёхлетних бескупонных",
"f": "−11,835 + 970.87 + 938.95 + 11 × 904.56",
"r": "+$24.98 сегодня, 0 потом"
}
],
"ans": "Да: купить 10 купонных облигаций, продать бескупонные (1 + 1 + 11) → +$24.98 сегодня"
},
{
"id": "6-24",
"ch": 6,
"en": "Assume there are four default-free bonds with the following prices and future cash flows:\nDo these bonds present an arbitrage opportunity? If so, how would you take advantage of this opportunity? If not, why not?",
"ru": "Облигации: A $934.58 (1000 через 1 год), B $881.66 (1000 через 2 года), C $1118.21 (100, 100, 1100), D $839.62 (1000 через 3 года). Есть ли арбитраж?",
"table": [
[
"Облигация",
"Цена",
"Год 1",
"Год 2",
"Год 3"
],
[
"A",
"$934.58",
"1,000",
"0",
"0"
],
[
"B",
"$881.66",
"0",
"1,000",
"0"
],
[
"C",
"$1,118.21",
"100",
"100",
"1,100"
],
[
"D",
"$839.62",
"0",
"0",
"1,000"
]
],
"steps": [
{
"h": "Ставки из бескупонных A, B, D",
"f": "(1,000/P)^(1/n) − 1",
"r": "7.0%, 6.5%, 6.0%"
},
{
"h": "Справедливая цена C",
"f": "100/1.07 + 100/1.065^2 + 1,100/1.06^3",
"r": "$1,105.21"
},
{
"h": "C стоит 1,118.21 — переоценена",
"f": "1,118.21 − 1,105.21",
"r": "$13.00"
},
{
"h": "Продать 10 C, купить 1 A, 1 B, 11 D",
"f": "11,182.10 − 934.58 − 881.66 − 11 × 839.62",
"r": "+$130.04 сегодня"
}
],
"ans": "Да: продать 10 облигаций C, купить A, B и 11 D → +$130.04 сегодня"
},
{
"id": "6-25",
"ch": 6,
"en": "Suppose you are given the following information about the default-free, coupon-paying yield curve:\na. Use arbitrage to determine the yield to maturity of a two-year, zero-coupon bond.\nb. What is the zero-coupon yield curve for years 1 through 4?",
"ru": "Купонная кривая: 1 год — купон 0%, YTM 2%; 2 года — 10%, 3.908%; 3 года — 6%, 5.840%; 4 года — 12%, 5.783%. (a) YTM 2-летней бескупонной? (b) Бескупонная кривая на 1–4 года?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4"
],
[
"Купон",
"0%",
"10%",
"6%",
"12%"
],
[
"YTM",
"2.000%",
"3.908%",
"5.840%",
"5.783%"
]
],
"steps": [
{
"h": "(a) Цена 2-летней купонной",
"f": "100/1.03908 + 1,100/1.03908^2",
"r": "$1,115.05"
},
{
"h": "Минус 1-летняя на $100",
"f": "100/1.02",
"r": "$98.04"
},
{
"h": "2-летняя бескупонная на $1,100",
"f": "1,115.05 − 98.04 → (1,100/1,017.01)^(1/2) − 1",
"r": "4.000%"
},
{
"h": "(b) 3 года: цена купонной минус купоны лет 1–2",
"f": "1,004.29 − 60/1.02 − 60/1.04^2 = 889.99",
"r": "6.000%"
},
{
"h": "4 года: аналогично",
"f": "1,216.50 − 120/1.02 − 120/1.04^2 − 120/1.06^3 = 887.15",
"r": "6.000%"
}
],
"ans": "(a) 4.000%; (b) 2%, 4%, 6%, 6%"
},
{
"id": "6-26",
"ch": 6,
"en": "Explain why the expected return of a corporate bond does not equal its yield to maturity.",
"ru": "Почему ожидаемая доходность корпоративной облигации не равна её YTM?",
"steps": [
{
"h": "YTM считается по обещанным платежам",
"f": "",
"r": ""
},
{
"h": "При дефолте получишь меньше",
"f": "ожидаемая доходность < YTM",
"r": ""
}
],
"ans": "YTM считают по обещанным платежам; из-за риска дефолта ожидаемая доходность ниже YTM."
},
{
"id": "6-27",
"ch": 6,
"en": "Grummon Corporation has issued zero-coupon corporate bonds with a five-year maturity. Investors believe there is a 20% chance that Grummon will default on these bonds. If Grummon does default, investors expect to receive only 50 cents per dollar they are owed. If investors require a 6% expected return on their investment in these bonds, what will be the price and yield to maturity on these bonds?",
"ru": "Бескупонная 5-летняя облигация Grummon: 20% шанс дефолта, при дефолте платят 50 центов с доллара. Требуемая ожидаемая доходность 6%. Цена и YTM?",
"steps": [
{
"h": "Ожидаемая выплата на $100",
"f": "0.8 × 100 + 0.2 × 50",
"r": "$90"
},
{
"h": "Цена",
"f": "90 / 1.06^5",
"r": "$67.25"
},
{
"h": "YTM по обещанным $100",
"f": "(100/67.25)^(1/5) − 1",
"r": "8.26%"
}
],
"ans": "Цена $67.25; YTM 8.26%"
},
{
"id": "6-28",
"ch": 6,
"en": "The following table summarizes the yields to maturity on several one-year, zero-coupon securities:\na. What is the price (expressed as a percentage of the face value) of a one-year, zero-coupon corporate bond with a AAA rating?\nb. What is the credit spread on AAA-rated corporate bonds?\nc. What is the credit spread on B-rated corporate bonds?\nd. How does the credit spread change with the bond rating? Why?",
"ru": "YTM 1-летних бескупонных: Treasury 3.1%, AAA 3.2%, BBB 4.2%, B 4.9%. (a) Цена AAA? (b) Спред AAA? (c) Спред B? (d) Как спред зависит от рейтинга?",
"table": [
[
"Бумага",
"Treasury",
"AAA",
"BBB",
"B"
],
[
"YTM",
"3.1%",
"3.2%",
"4.2%",
"4.9%"
]
],
"steps": [
{
"h": "(a)",
"f": "100 / 1.032",
"r": "96.899%"
},
{
"h": "(b) Спред = YTM − Treasury",
"f": "3.2% − 3.1%",
"r": "0.1%"
},
{
"h": "(c)",
"f": "4.9% − 3.1%",
"r": "1.8%"
},
{
"h": "(d) Ниже рейтинг → выше риск",
"f": "",
"r": "спред растёт"
}
],
"ans": "(a) 96.899% номинала; (b) 0.1%; (c) 1.8%; (d) чем ниже рейтинг, тем больше спред"
},
{
"id": "6-29",
"ch": 6,
"en": "Andrew Industries is contemplating issuing a 30-year bond with a coupon rate of 7% (annual coupon payments) and a face value of $1000. Andrew believes it can get a rating of A from Standard and Poor’s. However, due to recent financial difficulties at the company, Standard and Poor’s is warning that it may downgrade Andrew Industries bonds to BBB. Yields on A-rated, long-term bonds are currently 6.5%, and yields on BBB-rated bonds are 6.9%.\na. What is the price of the bond if Andrew maintains the A rating for the bond issue?\nb. What will the price of the bond be if it is downgraded?",
"ru": "30-летняя облигация $1000, купон 7% годовой. YTM для A — 6.5%, для BBB — 6.9%. Цена (a) с рейтингом A? (b) при понижении до BBB?",
"steps": [
{
"h": "(a)",
"f": "70/0.065 × (1 − 1/1.065^30) + 1,000/1.065^30",
"r": "$1,065.29"
},
{
"h": "(b)",
"f": "70/0.069 × (1 − 1/1.069^30) + 1,000/1.069^30",
"r": "$1,012.53"
}
],
"ans": "(a) $1,065.29; (b) $1,012.53"
},
{
"id": "6-30",
"ch": 6,
"en": "HMK Enterprises would like to raise $10 million to invest in capital expenditures. The company plans to issue five-year bonds with a face value of $1000 and a coupon rate of 6.5% (annual payments). The following table summarizes the yield to maturity for five-year (annual-pay) coupon corporate bonds of various ratings:\na. Assuming the bonds will be rated AA, what will the price of the bonds be?\nb. How much total principal amount of these bonds must HMK issue to raise $10 million today, assuming the bonds are AA rated? (Because HMK cannot issue a fraction of a bond, assume that all fractions are rounded to the nearest whole number.)\nc. What must the rating of the bonds be for them to sell at par?\nd. Suppose that when the bonds are issued, the price of each bond is $959.54. What is the likely rating of the bonds? Are they junk bonds?",
"ru": "HMK хочет $10 млн, 5-летние облигации $1000, купон 6.5%. YTM: AAA 6.2%, AA 6.3%, A 6.5%, BBB 6.9%, BB 7.5%. (a) Цена при AA? (b) Сколько номинала выпустить? (c) Рейтинг для продажи по номиналу? (d) Цена $959.54 — рейтинг?",
"table": [
[
"Рейтинг",
"AAA",
"AA",
"A",
"BBB",
"BB"
],
[
"YTM",
"6.2%",
"6.3%",
"6.5%",
"6.9%",
"7.5%"
]
],
"steps": [
{
"h": "(a)",
"f": "65/0.063 × (1 − 1/1.063^5) + 1,000/1.063^5",
"r": "$1,008.36"
},
{
"h": "(b) Число облигаций",
"f": "10,000,000 / 1,008.36 = 9,917.13",
"r": "9,918 шт. → $9,918,000"
},
{
"h": "(c) По номиналу, если YTM = купону 6.5%",
"f": "",
"r": "A"
},
{
"h": "(d) YTM при цене 959.54",
"f": "959.54 = 65/(1+y) + … + 1,065/(1+y)^5",
"r": "7.5% → BB (мусорные)"
}
],
"ans": "(a) $1,008.36; (b) 9,918 облигаций, $9,918,000 номинала; (c) A; (d) BB — да, мусорные"
},
{
"id": "6-31",
"ch": 6,
"en": "A BBB-rated corporate bond has a yield to maturity of 8.2%. A U.S. Treasury security has a yield to maturity of 6.5%. These yields are quoted as APRs with semiannual compounding. Both bonds pay semiannual coupons at a rate of 7% and have five years to maturity.\na. What is the price (expressed as a percentage of the face value) of the Treasury bond?\nb. What is the price (expressed as a percentage of the face value) of the BBB-rated corporate bond?\nc. What is the credit spread on the BBB bonds?",
"ru": "BBB: YTM 8.2%, Treasury: 6.5% (APR, полугодовые). Обе платят 7% раз в полгода, 5 лет. (a) Цена Treasury (% номинала)? (b) Цена BBB? (c) Кредитный спред?",
"steps": [
{
"h": "(a) 10 полугодий, ставка 3.25%",
"f": "3.5/0.0325 × (1 − 1/1.0325^10) + 100/1.0325^10",
"r": "102.11%"
},
{
"h": "(b) Ставка 4.1%",
"f": "3.5/0.041 × (1 − 1/1.041^10) + 100/1.041^10",
"r": "95.16%"
},
{
"h": "(c)",
"f": "8.2% − 6.5%",
"r": "1.7%"
}
],
"ans": "(a) 102.1%; (b) 95.2%; (c) 1.7%"
},
{
"id": "6-32",
"ch": 6,
"en": "The Isabelle Corporation rents prom dresses in its stores across the southern United States. It has just issued a five-year, zero-coupon corporate bond at a price of $74. You have purchased this bond and intend to hold it until maturity.\na. What is the yield to maturity of the bond?\nb. What is the expected return on your investment (expressed as an EAR) if there is no chance of default?\nc. What is the expected return (expressed as an EAR) if there is a 100% probability of default and you will recover 90% of the face value?\nd. What is the expected return (expressed as an EAR) if the probability of default is 50%, the likelihood of default is higher in bad times than good times, and, in the case of default, you will recover 90% of the face value?\ne. For parts (b–d), what can you say about the five-year, risk-free interest rate in each case?",
"ru": "5-летняя бескупонная облигация куплена за $74. (a) YTM? (b) Ожидаемая доходность без дефолта? (c) При 100% дефолте и возврате 90%? (d) При 50% дефолте с возвратом 90%? (e) Что можно сказать о безрисковой ставке?",
"steps": [
{
"h": "(a)",
"f": "(100/74)^(1/5) − 1",
"r": "6.21%"
},
{
"h": "(b) Нет дефолта → = YTM",
"f": "",
"r": "6.21%"
},
{
"h": "(c) Получишь 90",
"f": "(90/74)^(1/5) − 1",
"r": "3.99%"
},
{
"h": "(d) Ожидаемо 0.5 × 100 + 0.5 × 90 = 95",
"f": "(95/74)^(1/5) − 1",
"r": "5.12%"
},
{
"h": "(e) (b): безрисковая = 6.21%; (c): = 3.99%; (d): риск дефолта выше в плохие времена → безрисковая < 5.12%",
"f": "",
"r": ""
}
],
"ans": "(a) 6.21%; (b) 6.21%; (c) 3.99%; (d) 5.12%; (e) 6.21%, 3.99%, меньше 5.12%"
},
{
"id": "6-33",
"ch": 6,
"en": "What does it mean for a country to “inflate away” its debt? Why might this be costly for investors even if the country does not default?",
"ru": "Что значит «инфлировать» долг? Почему это плохо для инвесторов даже без дефолта?",
"steps": [
{
"h": "Страна печатает деньги, чтобы платить по долгу",
"f": "",
"r": ""
},
{
"h": "Растёт инфляция, валюта дешевеет → реальная стоимость выплат падает",
"f": "",
"r": ""
}
],
"ans": "Страна печатает деньги для выплат; инфляция и девальвация снижают реальную стоимость того, что получат инвесторы."
},
{
"id": "6-34",
"ch": 6,
"en": "Suppose the yield on German government bonds is 1%, while the yield on Spanish government bonds is 6%. Both bonds are denominated in euros. Which country do investors believe is more likely to default? Why?",
"ru": "Доходность немецких гособлигаций 1%, испанских 6%, обе в евро. Кто вероятнее объявит дефолт?",
"steps": [
{
"h": "Выше доходность → больше компенсация за риск дефолта",
"f": "6% > 1%",
"r": "Испания"
}
],
"ans": "Испания — инвесторы требуют более высокую доходность за больший риск дефолта."
},
{
"id": "6-A.1",
"ch": 6,
"en": "What is the forward rate for year 2 (the forward rate quoted today for an investment that begins in one year and matures in two years)?",
"ru": "(Кривая: 1 год 4.0%, 2 — 5.5%, 3 — 5.5%, 4 — 5.0%, 5 — 4.5%.) Форвардная ставка на 2-й год?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"5.5%",
"5.5%",
"5.0%",
"4.5%"
]
],
"steps": [
{
"h": "f₂ = (1 + YTM₂)^2 / (1 + YTM₁) − 1",
"f": "1.055^2 / 1.04 − 1",
"r": "7.02%"
}
],
"ans": "7.02%"
},
{
"id": "6-A.2",
"ch": 6,
"en": "What is the forward rate for year 3 (the forward rate quoted today for an investment that begins in two years and matures in three years)? What can you conclude about forward rates when the yield curve is flat?",
"ru": "(Та же кривая.) Форвардная ставка на 3-й год? Что при плоской кривой?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"5.5%",
"5.5%",
"5.0%",
"4.5%"
]
],
"steps": [
{
"h": "f₃ = (1 + YTM₃)^3 / (1 + YTM₂)^2 − 1",
"f": "1.055^3 / 1.055^2 − 1",
"r": "5.50%"
},
{
"h": "Плоская кривая → форвард = спот",
"f": "",
"r": ""
}
],
"ans": "5.50%; при плоской кривой форвардная ставка равна спотовой"
},
{
"id": "6-A.3",
"ch": 6,
"en": "What is the forward rate for year 5 (the forward rate quoted today for an investment that begins in four years and matures in five years)?",
"ru": "(Та же кривая.) Форвардная ставка на 5-й год?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"5.5%",
"5.5%",
"5.0%",
"4.5%"
]
],
"steps": [
{
"h": "f₅ = (1 + YTM₅)^5 / (1 + YTM₄)^4 − 1",
"f": "1.045^5 / 1.05^4 − 1",
"r": "2.52%"
}
],
"ans": "2.52%"
},
{
"id": "6-A.4",
"ch": 6,
"en": "Suppose you wanted to lock in an interest rate for an investment that begins in one year and matures in five years. What rate would you obtain if there are no arbitrage opportunities?",
"ru": "(Та же кривая.) Какую ставку можно зафиксировать на вложение с года 1 до года 5?",
"table": [
[
"Срок, лет",
"1",
"2",
"3",
"4",
"5"
],
[
"YTM",
"4.0%",
"5.5%",
"5.5%",
"5.0%",
"4.5%"
]
],
"steps": [
{
"h": "Нет арбитража: (1 + YTM₁)(1 + f)^4 = (1 + YTM₅)^5",
"f": "(1 + f)^4 = 1.045^5 / 1.04",
"r": "1.19825"
},
{
"h": "Корень 4-й степени",
"f": "1.19825^(1/4) − 1",
"r": "4.625%"
}
],
"ans": "4.625%"
},
{
"id": "6-A.5",
"ch": 6,
"en": "Suppose the yield on a one-year, zero-coupon bond is 5%. The forward rate for year 2 is 4%, and the forward rate for year 3 is 3%. What is the yield to maturity of a zero-coupon bond that matures in three years?",
"ru": "YTM 1-летней 5%, форвард на 2-й год 4%, на 3-й — 3%. YTM 3-летней бескупонной?",
"steps": [
{
"h": "(1 + YTM₃)^3 = 1.05 × 1.04 × 1.03",
"f": "",
"r": "1.12476"
},
{
"h": "Корень 3-й степени",
"f": "1.12476^(1/3) − 1",
"r": "3.997%"
}
],
"ans": "3.997%"
},
{
"id": "7-1",
"ch": 7,
"en": "Your brother wants to borrow $10,000 from you. He has offered to pay you back $12,000 in a year. If the cost of capital of this investment opportunity is 10%, what is its NPV? Should you undertake the investment opportunity? Calculate the IRR and use it to determine the maximum deviation allowable in the cost of capital estimate to leave the decision unchanged.",
"ru": "Брат просит $10,000 и вернёт $12,000 через год. Стоимость капитала 10%. NPV? Делать? IRR и допустимое отклонение ставки?",
"steps": [
{
"h": "NPV",
"f": "12,000/1.10 − 10,000",
"r": "$909.09"
},
{
"h": "IRR",
"f": "12,000/10,000 − 1",
"r": "20%"
},
{
"h": "Решение не изменится, пока r < IRR",
"f": "20% − 10%",
"r": "запас 10%"
}
],
"ans": "NPV = $909.09 → давать; IRR = 20%; ставка может вырасти на 10%"
},
{
"id": "7-2",
"ch": 7,
"en": "You are considering investing in a start-up company. The founder asked you for $200,000 today and you expect to get $1,000,000 in nine years. Given the riskiness of the investment opportunity, your cost of capital is 20%. What is the NPV of the investment opportunity? Should you undertake the investment opportunity? Calculate the IRR and use it to determine the maximum deviation allowable in the cost of capital estimate to leave the decision unchanged.",
"ru": "Стартап: $200,000 сейчас, $1,000,000 через 9 лет. Стоимость капитала 20%. NPV? IRR? Запас?",
"steps": [
{
"h": "NPV",
"f": "1,000,000/1.20^9 − 200,000",
"r": "−$6,193 < 0 → не вкладывать"
},
{
"h": "IRR",
"f": "(1,000,000/200,000)^(1/9) − 1",
"r": "19.58%"
},
{
"h": "Запас",
"f": "20% − 19.58%",
"r": "0.42%"
}
],
"ans": "NPV = −$6,193, не вкладывать; IRR = 19.58%; достаточно снижения ставки на 0.42%"
},
{
"id": "7-3",
"ch": 7,
"en": "You are considering opening a new plant. The plant will cost $100 million upfront. After that, it is expected to produce profits of $30 million at the end of every year. The cash flows are expected to last forever. Calculate the NPV of this investment opportunity if your cost of capital is 8%. Should you make the investment? Calculate the IRR and use it to determine the maximum deviation allowable in the cost of capital estimate to leave the decision unchanged.",
"ru": "Завод: $100 млн сейчас, затем $30 млн в год вечно. Стоимость капитала 8%. NPV? IRR? Запас?",
"steps": [
{
"h": "NPV (перпетуитет)",
"f": "−100 + 30/0.08",
"r": "$275 млн → строить"
},
{
"h": "IRR: 0 = −100 + 30/IRR",
"f": "IRR = 30/100",
"r": "30%"
},
{
"h": "Запас",
"f": "30% − 8%",
"r": "22%"
}
],
"ans": "NPV = $275 млн, строить; IRR = 30%; ставка может вырасти до 30% (на 22%)"
},
{
"id": "7-4",
"ch": 7,
"en": "Your firm is considering the launch of a new product, the XJ5. The upfront development cost is $10 million, and you expect to earn a cash flow of $3 million per year for the next five years. Plot the NPV profile for this project for discount rates ranging from 0% to 30%. For what range of discount rates is the project attractive?",
"ru": "XJ5: разработка $10 млн, затем $3 млн в год 5 лет. Профиль NPV для ставок 0–30%. При каких ставках проект выгоден?",
"table": [
[
"r",
"0%",
"5%",
"10%",
"15%",
"20%",
"30%"
],
[
"NPV, $ млн",
"5.000",
"2.988",
"1.372",
"0.056",
"−1.028",
"−2.693"
]
],
"steps": [
{
"h": "NPV(r) = −10 + 3/r × (1 − 1/(1+r)^5)",
"f": "",
"r": ""
},
{
"h": "Значения",
"f": "r: 0%, 5%, 10%, 15%, 20%, 30%",
"r": "NPV: 5.000, 2.988, 1.372, 0.056, −1.028, −2.693"
},
{
"h": "IRR — где NPV = 0",
"f": "",
"r": "15.24%"
}
],
"ans": "Проект выгоден при ставке ниже 15.24% (IRR)"
},
{
"id": "7-5",
"ch": 7,
"en": "Bill Clinton reportedly was paid $10 million to write his book My Way. The book took three years to write. In the time he spent writing, Clinton could have been paid to make speeches. Given his popularity, assume that he could earn $8 million per year (paid at the end of the year) speaking instead of writing. Assume his cost of capital is 10% per year.\na. What is the NPV of agreeing to write the book (ignoring any royalty payments)?\nb. Assume that, once the book is finished, it is expected to generate royalties of $5 million in the first year (paid at the end of the year) and these royalties are expected to decrease at a rate of 30% per year in perpetuity. What is the NPV of the book with the royalty payments?",
"ru": "Клинтон: $10 млн за книгу сейчас, но 3 года теряет $8 млн в год на лекциях. Ставка 10%. (a) NPV? (b) Плюс роялти $5 млн в конце года 4, затем −30% в год вечно?",
"steps": [
{
"h": "(a) +10 сейчас минус аннуитет 8 на 3 года",
"f": "10 − 8/0.10 × (1 − 1/1.1^3)",
"r": "−$9.895 млн"
},
{
"h": "(b) Роялти — убывающий перпетуитет, стоимость на год 3",
"f": "5 / (0.10 − (−0.30)) = 5 / 0.4",
"r": "$12.5 млн"
},
{
"h": "На сегодня",
"f": "12.5 / 1.1^3",
"r": "$9.391 млн"
},
{
"h": "NPV",
"f": "−9.895 + 9.391",
"r": "−$503,381"
}
],
"ans": "(a) −$9.895 млн; (b) −$503,381"
},
{
"id": "7-6",
"ch": 7,
"en": "FastTrack Bikes, Inc. is thinking of developing a new composite road bike. Development will take six years and the cost is $200,000 per year. Once in production, the bike is expected to make $300,000 per year for 10 years. Assume the cost of capital is 10%.\na. Calculate the NPV of this investment opportunity, assuming all cash flows occur at the end of each year. Should the company make the investment?\nb. By how much must the cost of capital estimate deviate to change the decision? (Hint: Use Excel to calculate the IRR.)\nc. What is the NPV of the investment if the cost of capital is 14%?",
"ru": "FastTrack: разработка 6 лет по $200,000 в год, затем $300,000 в год 10 лет. Ставка 10%. (a) NPV? (b) Запас ставки (IRR)? (c) NPV при 14%?",
"steps": [
{
"h": "(a) NPV = −аннуитет 200,000 (6 лет) + аннуитет 300,000 (10 лет) / 1.1^6",
"f": "−200,000/0.1 × (1 − 1/1.1^6) + 300,000/0.1 × (1 − 1/1.1^10) / 1.1^6",
"r": "$169,482 → делать"
},
{
"h": "(b) IRR (Excel)",
"f": "",
"r": "12.66% → запас 2.66%"
},
{
"h": "(c) При 14%",
"f": "та же формула с r = 0.14",
"r": "−$64,816"
}
],
"ans": "(a) $169,482, делать; (b) IRR 12.66%, запас 2.66%; (c) −$64,816"
},
{
"id": "7-7",
"ch": 7,
"en": "OpenSeas, Inc. is evaluating the purchase of a new cruise ship. The ship would cost $500 million, and would operate for 20 years. OpenSeas expects annual cash flows from operating the ship to be $70 million (at the end of each year) and its cost of capital is 12%.\na. Prepare an NPV profile of the purchase.\nb. Estimate the IRR (to the nearest 1%) from the graph.\nc. Is the purchase attractive based on these estimates?\nd. How far off could OpenSeas’ cost of capital be (to the nearest 1%) before your purchase decision would change?",
"ru": "OpenSeas: лайнер $500 млн, $70 млн в год 20 лет, стоимость капитала 12%. (a) Профиль NPV, (b) IRR, (c) выгодно? (d) запас?",
"steps": [
{
"h": "NPV(r) = −500 + 70/r × (1 − 1/(1+r)^20)",
"f": "",
"r": ""
},
{
"h": "Значения",
"f": "0%: 900; 5%: 372.35; 10%: 95.95; 12%: 22.86; 13%: −8.27",
"r": "$ млн"
},
{
"h": "(b) IRR",
"f": " ",
"r": "12.72% ≈ 13%"
},
{
"h": "(c) NPV при 12% > 0",
"f": "",
"r": "$22.86 млн → покупать"
},
{
"h": "(d)",
"f": "12.72% − 12%",
"r": "0.72%"
}
],
"ans": "(b) IRR ≈ 12.72%; (c) да, NPV = $22.86 млн; (d) ставка может быть занижена на 0.72%"
},
{
"id": "7-8",
"ch": 7,
"en": "You are considering an investment in a clothes distributor. The company needs $100,000 today and expects to repay you $120,000 in a year from now. What is the IRR of this investment opportunity? Given the riskiness of the investment opportunity, your cost of capital is 20%. What does the IRR rule say about whether you should invest?",
"ru": "Нужно $100,000 сейчас, вернут $120,000 через год. Стоимость капитала 20%. IRR? Что говорит правило IRR?",
"steps": [
{
"h": "IRR",
"f": "120,000/100,000 − 1",
"r": "20%"
},
{
"h": "IRR = стоимости капитала",
"f": "",
"r": "безразлично"
}
],
"ans": "IRR = 20% = стоимости капитала → безразлично"
},
{
"id": "7-9",
"ch": 7,
"en": "You have been offered a very long term investment opportunity to increase your money one hundredfold. You can invest $1000 today and expect to receive $100,000 in 40 years. Your cost of capital for this (very risky) opportunity is 25%. What does the IRR rule say about whether the investment should be undertaken? What about the NPV rule? Do they agree?",
"ru": "Вложить $1000, получить $100,000 через 40 лет. Стоимость капитала 25%. Что говорят правила IRR и NPV?",
"steps": [
{
"h": "IRR",
"f": "(100,000/1,000)^(1/40) − 1",
"r": "12.2% < 25% → нет"
},
{
"h": "NPV",
"f": "100,000/1.25^40 − 1,000",
"r": "−$986.71 < 0 → нет"
}
],
"ans": "IRR 12.2% < 25%, NPV −$986.71 — оба правила: не вкладывать"
},
{
"id": "7-10",
"ch": 7,
"en": "Does the IRR rule agree with the NPV rule in Problem 3? Explain.",
"ru": "Совпадает ли правило IRR с правилом NPV в задаче 3?",
"steps": [
{
"h": "Из задачи 3",
"f": "IRR = 30/100",
"r": "30%"
},
{
"h": "IRR > 8% и NPV > 0",
"f": "",
"r": "совпадают"
},
{
"h": "В решебнике есть вариант с первым платежом в год 2",
"f": "NPV = 30/0.08/1.08 − 100 = 247.22; IRR = 24.16%",
"r": "вывод тот же"
}
],
"ans": "Да: IRR (30%) > 8%, и NPV > 0 — оба говорят «строить»"
},
{
"id": "7-11",
"ch": 7,
"en": "How many IRRs are there in part (a) of Problem 5? Does the IRR rule give the right answer in this case? How many IRRs are there in part (b) of Problem 5? Does the IRR rule work in this case?",
"ru": "Сколько IRR в задаче 5(a)? Работает ли правило IRR? А в 5(b)?",
"steps": [
{
"h": "(a) Потоки +10, −8, −8, −8",
"f": "NPV = 10 − 8/r × (1 − 1/(1+r)^3) = 0",
"r": "один IRR = 60.74%"
},
{
"h": "Правило IRR говорит «писать», но NPV < 0",
"f": "",
"r": "IRR ошибается"
},
{
"h": "(b) NPV = 10 − 8/r × (1 − 1/(1+r)^3) + 5/(r + 0.3) / (1+r)^3",
"f": "",
"r": "два IRR: 7.165% и 41.568%"
},
{
"h": "Несколько IRR → правило IRR не работает",
"f": "",
"r": ""
}
],
"ans": "(a) один IRR 60.74%, но правило даёт неверный ответ; (b) два IRR (7.165% и 41.568%) → правило не работает"
},
{
"id": "7-12",
"ch": 7,
"en": "Professor Wendy Smith has been offered the following deal: A law firm would like to retain her for an upfront payment of $50,000. In return, for the next year the firm would have access to 8 hours of her time every month. Smith’s rate is $550 per hour and her opportunity cost of capital is 15% (EAR). What does the IRR rule advise regarding this opportunity? What about the NPV rule?",
"ru": "Профессор: $50,000 сразу, взамен 8 часов в месяц на год ($550/час → $4,400 в месяц). Стоимость капитала 15% (EAR). Правила IRR и NPV?",
"steps": [
{
"h": "Потоки",
"f": "мес. 0: +50,000; мес. 1–12: −4,400",
"r": ""
},
{
"h": "Месячный IRR",
"f": "50,000 = 4,400/r × (1 − 1/(1+r)^12)",
"r": "0.8484%"
},
{
"h": "В годовых (EAR)",
"f": "1.008484^12 − 1",
"r": "10.67% < 15% → по IRR отказаться"
},
{
"h": "Месячная ставка капитала",
"f": "1.15^(1/12) − 1",
"r": "1.1715%"
},
{
"h": "NPV",
"f": "50,000 − 4,400/0.011715 × (1 − 1/1.011715^12)",
"r": "$1,010.06 > 0 → принять"
}
],
"ans": "IRR говорит «нет» (EAR 10.67% < 15%), но NPV = $1,010.06 > 0 → правильно принять"
},
{
"id": "7-13",
"ch": 7,
"en": "Innovation Company is thinking about marketing a new software product. Upfront costs to market and develop the product are $5 million. The product is expected to generate profits of $1 million per year for 10 years. The company will have to provide product support expected to cost $100,000 per year in perpetuity. Assume all profits and expenses occur at the end of the year.\na. What is the NPV of this investment if the cost of capital is 6%? Should the firm undertake the project? Repeat the analysis for discount rates of 2% and 12%.\nb. How many IRRs does this investment opportunity have?\nc. Can the IRR rule be used to evaluate this investment? Explain.",
"ru": "Софт: $5 млн сейчас, прибыль $1 млн в год 10 лет, поддержка $100,000 в год вечно. (a) NPV при 6%, 2%, 12%? (b) Сколько IRR? (c) Можно ли применять правило IRR?",
"steps": [
{
"h": "NPV = −5 + 1/r × (1 − 1/(1+r)^10) − 0.1/r",
"f": "",
"r": ""
},
{
"h": "(a) r = 6%",
"f": "",
"r": "$693,420.38 → делать"
},
{
"h": "r = 2%",
"f": "",
"r": "−$1,017,414.99"
},
{
"h": "r = 12%",
"f": "",
"r": "−$183,110.30"
},
{
"h": "(b) NPV меняет знак дважды",
"f": "",
"r": "IRR: 2.7458% и 10.8792%"
},
{
"h": "(c) Два IRR → правило IRR неприменимо",
"f": "",
"r": ""
}
],
"ans": "(a) 6%: $693,420.38; 2%: −$1,017,414.99; 12%: −$183,110.30; (b) два IRR; (c) нет"
},
{
"id": "7-14",
"ch": 7,
"en": "You own a coal mining company and are considering opening a new mine. The mine itself will cost $120 million to open. If this money is spent immediately, the mine will generate $20 million for the next 10 years. After that, the coal will run out and the site must be cleaned and maintained at environmental standards. The cleaning and maintenance are expected to cost $2 million per year in perpetuity. What does the IRR rule say about whether you should accept this opportunity? If the cost of capital is 8%, what does the NPV rule say?",
"ru": "Шахта: $120 млн сейчас, $20 млн в год 10 лет, потом рекультивация $2 млн в год вечно. Правило IRR? NPV при 8%?",
"steps": [
{
"h": "NPV = −120 + 20/r × (1 − 1/(1+r)^10) − 2/r / (1+r)^10",
"f": "",
"r": ""
},
{
"h": "Два IRR",
"f": "",
"r": "2.924% и 8.723% → IRR нельзя применять"
},
{
"h": "NPV при 8%",
"f": "",
"r": "$2,621,791 > 0 → открывать"
}
],
"ans": "Два IRR (2.924%, 8.723%) — правило IRR не работает; NPV = $2,621,791 → открывать"
},
{
"id": "7-15",
"ch": 7,
"en": "Your firm spends $500,000 per year in regular maintenance of its equipment. Due to the economic downturn, the firm considers forgoing these maintenance expenses for the next three years. If it does so, it expects it will need to spend $2 million in year 4 replacing failed equipment.\na. What is the IRR of the decision to forgo maintenance of the equipment?\nb. Does the IRR rule work for this decision?\nc. For what costs of capital is forgoing maintenance a good decision?",
"ru": "Фирма тратит $500,000 в год на обслуживание. Можно 3 года не тратить, но в год 4 придётся потратить $2 млн. (a) IRR? (b) Работает ли правило IRR? (c) При каких ставках это выгодно?",
"steps": [
{
"h": "Потоки ($000)",
"f": "годы 1–3: +500; год 4: −2,000",
"r": ""
},
{
"h": "(a) IRR",
"f": "500/(1+r) + 500/(1+r)^2 + 500/(1+r)^3 − 2,000/(1+r)^4 = 0",
"r": "15.09%"
},
{
"h": "NPV при 10%",
"f": "",
"r": "−$122,601"
},
{
"h": "(b) Сначала плюсы, потом минус → правило наоборот",
"f": "",
"r": "не работает"
},
{
"h": "(c) NPV > 0 только при r > IRR",
"f": "",
"r": "r > 15.09%"
}
],
"ans": "(a) 15.09%; (b) нет; (c) выгодно при стоимости капитала выше 15.09%"
},
{
"id": "7-16",
"ch": 7,
"en": "You are considering investing in a new gold mine in South Africa. Gold in South Africa is buried very deep, so the mine will require an initial investment of $250 million. Once this investment is made, the mine is expected to produce revenues of $30 million per year for the next 20 years. It will cost $10 million per year to operate the mine. After 20 years, the gold will be depleted. The mine must then be stabilized on an ongoing basis, which will cost $5 million per year in perpetuity. Calculate the IRR of this investment. (Hint: Plot the NPV as a function of the discount rate.)",
"ru": "Золотая шахта: $250 млн сейчас, выручка $30 млн и затраты $10 млн в год 20 лет, затем $5 млн в год вечно. IRR?",
"steps": [
{
"h": "Чистый поток 20 лет: 30 − 10",
"f": "$20 млн",
"r": ""
},
{
"h": "NPV = −250 + 20/r × (1 − 1/(1+r)^20) − 5/r / (1+r)^20",
"f": "",
"r": ""
},
{
"h": "Проверка",
"f": "2%: −91.2; 5%: −38.4; 10%: −87.2",
"r": "NPV < 0 везде"
},
{
"h": "График не пересекает ноль",
"f": "",
"r": "IRR нет"
}
],
"ans": "IRR не существует (NPV отрицателен при любой ставке)"
},
{
"id": "7-17",
"ch": 7,
"en": "Your firm has been hired to develop new software for the university’s class registration system. Under the contract, you will receive $500,000 as an upfront payment. You expect the development costs to be $450,000 per year for the next three years. Once the new system is in place, you will receive a final payment of $900,000 from the university four years from now.\na. What are the IRRs of this opportunity?\nb. If your cost of capital is 10%, is the opportunity attractive?",
"ru": "Контракт: +$500,000 сразу, −$450,000 в год 3 года, +$900,000 в год 4. (a) IRR? (b) Выгодно при 10%? (c) Если финальный платёж $1 млн — IRR? (d) Выгодно?",
"steps": [
{
"h": "(a) Потоки ($000): 500, −450, −450, −450, 900",
"f": "",
"r": "IRR: 8.53% и 31.16%"
},
{
"h": "(b) NPV при 10%",
"f": "",
"r": "−$4,371 → нет"
},
{
"h": "(c) Потоки: 500, −450, −450, −450, 1,000",
"f": "NPV > 0 при любой ставке",
"r": "IRR нет"
},
{
"h": "(d) NPV при 10%",
"f": "",
"r": "$63,930 → да"
}
],
"ans": "(a) 8.53% и 31.16%; (b) нет, NPV = −$4,371; (c) IRR не существует; (d) да, NPV = $63,930"
},
{
"id": "7-18",
"ch": 7,
"en": "You are considering constructing a new plant in a remote wilderness area to process the ore from a planned mining operation. You anticipate that the plant will take a year to build and cost $100 million upfront. Once built, it will generate cash flows of $15 million at the end of every year over the life of the plant. The plant will be useless 20 years after its completion once the mine runs out of ore. At that point you expect to pay $200 million to shut the plant down and restore the area to its pristine state. Using a cost of capital of 12%,\na. What is the NPV of the project?\nb. Is using the IRR rule reliable for this project? Explain.\nc. What are the IRR’s of this project?",
"ru": "Завод: $100 млн сейчас, строится год, потом $15 млн в год 20 лет; через 20 лет после запуска — $200 млн на закрытие. Ставка 12%. (a) NPV? (b) Надёжно ли правило IRR? (c) Какие IRR?",
"steps": [
{
"h": "(a) NPV = −100 + 15/r × (1 − 1/(1+r)^20) / (1+r) − 200/(1+r)^21",
"f": "",
"r": "−$18.5 млн"
},
{
"h": "(b) Отрицательный поток после положительных",
"f": "",
"r": "IRR ненадёжно"
},
{
"h": "(c) Сумма потоков −100 + 15 × 20 − 200 = 0",
"f": "",
"r": "IRR = 0%"
},
{
"h": "Второй корень",
"f": "",
"r": "7.06%"
}
],
"ans": "(a) −$18.5 млн; (b) нет; (c) 0% и 7.06%"
},
{
"id": "7-19",
"ch": 7,
"en": "You are a real estate agent thinking of placing a sign advertising your services at a local bus stop. The sign will cost $5000 and will be posted for one year. You expect that it will generate additional revenue of $500 per month. What is the payback period?",
"ru": "Реклама $5000 на год, приносит $500 в месяц. Срок окупаемости?",
"steps": [
{
"h": "Payback",
"f": "5,000 / 500",
"r": "10 месяцев"
}
],
"ans": "10 месяцев"
},
{
"id": "7-20",
"ch": 7,
"en": "You are considering making a movie. The movie is expected to cost $10 million upfront and take a year to make. After that, it is expected to make $5 million when it is released in one year and $2 million per year for the following four years. What is the payback period of this investment? If you require a payback period of two years, will you make the movie? Does the movie have a positive NPV if the cost of capital is 10%?",
"ru": "Фильм: $10 млн сейчас, год съёмок, затем $5 млн при выходе (год 2) и $2 млн в годы 3–6. Payback? Снимать при пороге 2 года? NPV при 10%?",
"steps": [
{
"h": "Накопленный поток",
"f": "год 2: 5; год 3: 7; год 4: 9; год 5: 11 ≥ 10",
"r": "окупится за 5 лет"
},
{
"h": "5 > 2 → по правилу окупаемости не снимать",
"f": "",
"r": ""
},
{
"h": "NPV",
"f": "−10 + 5/1.1^2 + 2/0.1 × (1 − 1/1.1^4) / 1.1^2",
"r": "−$628,322 → тоже нет"
}
],
"ans": "Payback 5 лет → не снимать; NPV = −$628,322 — правила совпадают"
},
{
"id": "7-21",
"ch": 7,
"en": "You are deciding between two mutually exclusive investment opportunities. Both require the same initial investment of $10 million. Investment A will generate $2 million per year (starting at the end of the first year) in perpetuity. Investment B will generate $1.5 million at the end of the first year and its revenues will grow at 2% per year for every year after that.\na. Which investment has the higher IRR?\nb. Which investment has the higher NPV when the cost of capital is 7%?\nc. In this case, for what values of the cost of capital does picking the higher IRR give the correct answer as to which investment is the best opportunity?",
"ru": "Два взаимоисключающих проекта по $10 млн. A: $2 млн в год вечно. B: $1.5 млн через год, рост 2% вечно. (a) У кого выше IRR? (b) У кого выше NPV при 7%? (c) При каких ставках правило IRR даёт верный выбор?",
"steps": [
{
"h": "(a) A: 2/r − 10 = 0",
"f": "IRR_A = 2/10",
"r": "20%"
},
{
"h": "B: 1.5/(r − 0.02) − 10 = 0",
"f": "IRR_B = 0.15 + 0.02",
"r": "17%"
},
{
"h": "(b) NPV при 7%",
"f": "A: 2/0.07 − 10; B: 1.5/0.05 − 10",
"r": "A: $18.57 млн; B: $20 млн → B"
},
{
"h": "(c) Точка пересечения: 2/r = 1.5/(r − 0.02)",
"f": "0.5r = 0.04",
"r": "r = 8%"
}
],
"ans": "(a) A (20% против 17%); (b) B ($20 млн против $18.57 млн); (c) при ставке выше 8%"
},
{
"id": "7-22",
"ch": 7,
"en": "You have just started your summer internship, and your boss asks you to review a recent analysis that was done to compare three alternative proposals to enhance the firm’s manufacturing facility. You find that the prior analysis ranked the proposals according to their IRR, and recommended the highest IRR option, Proposal A. You are concerned and decide to redo the analysis using NPV to determine whether this recommendation was appropriate. But while you are confident the IRRs were computed correctly, it seems that some of the underlying data regarding the cash flows that were estimated for each proposal was not included in the report. For Proposal B, you cannot find information regarding the total initial investment that was required in year 0. And for Proposal C, you cannot find the data regarding additional salvage value that will be recovered in year 3. Here is the information you have:\nSuppose the appropriate cost of capital for each alternative is 10%. Using this information, determine the NPV of each project. Which project should the firm choose?\nSuppose the appropriate cost of capital for each alternative is 10%. Using this information, determine the NPV of each project. Which project should the firm choose?\nWhy is ranking the projects by their IRR not valid in this situation?",
"ru": "Три проекта ранжированы по IRR: A 60%, B 55%, C 50%. Для B не хватает вложения в год 0, для C — потока в год 3. Стоимость капитала 10%. NPV каждого? Что выбрать?",
"table": [
[
"Проект",
"IRR",
"Год 0",
"Год 1",
"Год 2",
"Год 3"
],
[
"A",
"60.0%",
"−100",
"30",
"153",
"88"
],
[
"B",
"55.0%",
"?",
"0",
"206",
"95"
],
[
"C",
"50.0%",
"−100",
"37",
"0",
"? + 0"
]
],
"steps": [
{
"h": "A",
"f": "−100 + 30/1.1 + 153/1.1^2 + 88/1.1^3",
"r": "$119.83"
},
{
"h": "B: находим CF₀ из IRR 55%",
"f": "CF₀ = −(206/1.55^2 + 95/1.55^3)",
"r": "−$111.26"
},
{
"h": "NPV B",
"f": "−111.26 + 206/1.1^2 + 95/1.1^3",
"r": "$130.37"
},
{
"h": "C: находим CF₃ из IRR 50%",
"f": "CF₃ = 100 × 1.5^3 − 37 × 1.5^2",
"r": "$254.25"
},
{
"h": "NPV C",
"f": "−100 + 37/1.1 + 254.25/1.1^3",
"r": "$124.66"
},
{
"h": "Наибольший NPV",
"f": "",
"r": "B"
}
],
"ans": "NPV: A $119.83, B $130.37, C $124.66 → выбрать B; IRR нельзя сравнивать — разный масштаб и время потоков"
},
{
"id": "7-23",
"ch": 7,
"en": "Use the incremental IRR rule to correctly choose between the investments in Problem 21 when the cost of capital is 7%. At what cost of capital would your decision change?",
"ru": "Правилом приростного IRR выбери между проектами задачи 21 при 7%. При какой ставке решение меняется?",
"steps": [
{
"h": "Разница B − A",
"f": "год 0: 0; год t: 1.5 × 1.02^(t−1) − 2",
"r": ""
},
{
"h": "NPV разницы = 1.5/(r − 0.02) − 2/r = 0",
"f": "1.5r = 2r − 0.04",
"r": "r = 8%"
},
{
"h": "Приростной IRR 8% > 7%",
"f": "",
"r": "выбрать B"
}
],
"ans": "Приростной IRR 8% > 7% → B; решение меняется при ставке 8%"
},
{
"id": "7-24",
"ch": 7,
"en": "You work for an outdoor play structure manufacturing company and are trying to decide between two projects:\nYou can undertake only one project. If your cost of capital is 8%, use the incremental IRR rule to make the correct decision.",
"ru": "Playhouse: −30, 15, 20; Fort: −80, 39, 52 ($000). Стоимость капитала 8%. Выбери правилом приростного IRR.",
"table": [
[
"Проект",
"Год 0",
"Год 1",
"Год 2"
],
[
"Playhouse",
"−30",
"15",
"20"
],
[
"Fort",
"−80",
"39",
"52"
]
],
"steps": [
{
"h": "Разница Fort − Playhouse",
"f": "−50, 24, 32",
"r": ""
},
{
"h": "NPV разницы = 0",
"f": "−50 + 24/(1+r) + 32/(1+r)^2 = 0",
"r": ""
},
{
"h": "Квадратное уравнение",
"f": "r = (−100 + 24 + √(24² + 4 × 50 × 32)) / 100",
"r": "7.522%"
},
{
"h": "7.522% < 8%",
"f": "",
"r": "Playhouse"
}
],
"ans": "Приростной IRR 7.522% < 8% → Playhouse"
},
{
"id": "7-25",
"ch": 7,
"en": "You are evaluating the following two projects:\nUse the incremental IRR to determine the range of discount rates for which each project is optimal to undertake. Note that you should also include the range in which it does not make sense to take either project.",
"ru": "X: −30, 20, 20; Y: −80, 40, 60 ($000). Через приростной IRR найди диапазоны ставок, где оптимален каждый (и где ни один).",
"table": [
[
"Проект",
"Год 0",
"Год 1",
"Год 2"
],
[
"X",
"−30",
"20",
"20"
],
[
"Y",
"−80",
"40",
"60"
]
],
"steps": [
{
"h": "IRR X",
"f": "−30 + 20/(1+r) + 20/(1+r)^2 = 0",
"r": "21.53%"
},
{
"h": "IRR Y",
"f": "−80 + 40/(1+r) + 60/(1+r)^2 = 0",
"r": "15.14%"
},
{
"h": "Приростной Y − X: −50, 20, 40",
"f": "",
"r": "11.65%"
},
{
"h": "Вывод",
"f": "r < 11.65%: Y; 11.65%–21.53%: X; > 21.53%: ни один",
"r": ""
}
],
"ans": "Y при r < 11.65%; X при 11.65% < r < 21.53%; ни один при r > 21.53%"
},
{
"id": "7-26",
"ch": 7,
"en": "Consider two investment projects, which both require an upfront investment of $10 million, and both of which pay a constant positive amount each year for the next 10 years. Under what conditions can you rank these projects by comparing their IRRs?",
"ru": "Два проекта по $10 млн, оба платят постоянную сумму 10 лет. Когда можно сравнивать по IRR?",
"steps": [
{
"h": "Одинаковый масштаб и одинаковая структура потоков",
"f": "",
"r": ""
},
{
"h": "Плюс одинаковый риск (одна ставка)",
"f": "",
"r": "можно сравнивать IRR"
}
],
"ans": "Когда у них одинаковый риск (стоимость капитала): масштаб и время потоков уже совпадают."
},
{
"id": "7-27",
"ch": 7,
"en": "You are considering a safe investment opportunity that requires a $1000 investment today, and will pay $500 two years from now and another $750 five years from now.\na. What is the IRR of this investment?\nb. If you are choosing between this investment and putting your money in a safe bank account that pays an EAR of 5% per year for any horizon, can you make the decision by simply comparing this EAR with the IRR of the investment? Explain.",
"ru": "Безрисковое вложение: $1000 сейчас, $500 через 2 года и $750 через 5 лет. (a) IRR? (b) Можно ли сравнить с депозитом 5% EAR по IRR?",
"steps": [
{
"h": "(a) −1,000 + 500/(1+r)^2 + 750/(1+r)^5 = 0",
"f": "",
"r": "6.16%"
},
{
"h": "(b) Одинаковые масштаб, время и риск",
"f": "6.16% > 5%",
"r": "да, вложение лучше"
}
],
"ans": "(a) 6.16%; (b) да — масштаб, время и риск одинаковы"
},
{
"id": "7-28",
"ch": 7,
"en": "AOL is considering two proposals to overhaul its network infrastructure. They have received two bids. The first bid, from Huawei, will require a $20 million upfront investment and will generate $20 million in savings for AOL each year for the next three years. The second bid, from Cisco, requires a $100 million upfront investment and will generate $60 million in savings each year for the next three years.\na. What is the IRR for AOL associated with each bid?\nb. If the cost of capital for this investment is 12%, what is the NPV for AOL of each bid? Suppose Cisco modifies its bid by offering a lease contract instead. Under the terms of the lease, AOL will pay $20 million upfront, and $35 million per year for the next three years. AOL’s savings will be the same as with Cisco’s original bid.\nc. Including its savings, what are AOL’s net cash flows under the lease contract? What is the IRR of the Cisco bid now?\nd. Is this new bid a better deal for AOL than Cisco’s original bid? Explain.",
"ru": "AOL: Huawei — $20 млн сейчас, экономия $20 млн в год 3 года; Cisco — $100 млн, экономия $60 млн в год 3 года. (a) IRR? (b) NPV при 12%? (c) Лизинг Cisco: $20 млн сейчас и $35 млн в год — потоки и IRR? (d) Это лучше?",
"steps": [
{
"h": "(a) IRR",
"f": "Huawei: −20, 20, 20, 20; Cisco: −100, 60, 60, 60",
"r": "83.9%; 36.3%"
},
{
"h": "(b) NPV при 12%",
"f": "−20 + 20/0.12 × (1 − 1/1.12^3); −100 + 60/0.12 × (1 − 1/1.12^3)",
"r": "$28.0 млн; $44.1 млн"
},
{
"h": "(c) Лизинг: −20, 60 − 35 = 25, 25, 25",
"f": "",
"r": "111.9%"
},
{
"h": "(d) По сути это заём 80 сейчас с выплатой 35 в год",
"f": "IRR(80, −35, −35, −35)",
"r": "14.9% — дорого"
}
],
"ans": "(a) Huawei 83.9%, Cisco 36.3%; (b) $28.0 млн и $44.1 млн; (c) IRR 111.9%; (d) нет — это заём под 14.9%"
},
{
"id": "7-29",
"ch": 7,
"en": "Natasha’s Flowers, a local florist, purchases fresh flowers each day at the local flower market. The buyer has a budget of $1000 per day to spend. Different flowers have different profit margins, and also a maximum amount the shop can sell. Based on past experience, the shop has estimated the following NPV of purchasing each type:\nWhat combination of flowers should the shop purchase each day?",
"ru": "Цветы: бюджет $1000 в день. NPV/стоимость/максимум букетов: розы $3/$20/25, лилии $8/$30/10, анютины глазки $4/$30/10, орхидеи $20/$80/5. Что покупать?",
"table": [
[
"Цветы",
"NPV за букет",
"Цена букета",
"Макс. букетов"
],
[
"Розы",
"$3",
"$20",
"25"
],
[
"Лилии",
"$8",
"$30",
"10"
],
[
"Анютины глазки",
"$4",
"$30",
"10"
],
[
"Орхидеи",
"$20",
"$80",
"5"
]
],
"steps": [
{
"h": "Индекс прибыльности PI = NPV / стоимость",
"f": "розы 0.15; лилии 0.267; анютины 0.133; орхидеи 0.25",
"r": ""
},
{
"h": "Берём по убыванию PI",
"f": "лилии: 10 × 30 = $300; орхидеи: 5 × 80 = $400",
"r": "$700"
},
{
"h": "Остаток $300 → розы",
"f": "15 букетов × $20",
"r": "$300"
}
],
"ans": "Лилии на $300, орхидеи на $400, розы на $300"
},
{
"id": "7-30",
"ch": 7,
"en": "You own a car dealership and are trying to decide how to configure the showroom floor. The floor has 2000 square feet of usable space. You have hired an analyst and asked her to estimate the NPV of putting a particular model on the floor and how much space each model requires:\nIn addition, the showroom also requires office space. The analyst has estimated that office space generates an NPV of $14 per square foot. What models should be displayed on the floor and how many square feet should be devoted to office space?",
"ru": "Шоурум 2000 кв. футов. Модели (NPV/площадь): MB345 $3000/200, MC237 $5000/250, MY456 $4000/240, MG231 $1000/150, MT347 $6000/450, MF302 $4000/200, MG201 $1500/150. Офис даёт $14 за фут. Что выставить?",
"table": [
[
"Модель",
"NPV",
"Площадь"
],
[
"MB345",
"$3,000",
"200"
],
[
"MC237",
"$5,000",
"250"
],
[
"MY456",
"$4,000",
"240"
],
[
"MG231",
"$1,000",
"150"
],
[
"MT347",
"$6,000",
"450"
],
[
"MF302",
"$4,000",
"200"
],
[
"MG201",
"$1,500",
"150"
]
],
"steps": [
{
"h": "NPV на кв. фут",
"f": "MC237 20; MF302 20; MY456 16.67; MB345 15; офис 14; MT347 13.33; MG201 10; MG231 6.67",
"r": ""
},
{
"h": "Выше $14 только 4 модели",
"f": "250 + 200 + 240 + 200",
"r": "890 кв. футов"
},
{
"h": "Остальное — офис",
"f": "2,000 − 890",
"r": "1,110 кв. футов"
}
],
"ans": "MC237, MF302, MY456, MB345 (890 кв. футов); офис 1,110 кв. футов"
},
{
"id": "7-31",
"ch": 7,
"en": "Kaimalino Properties (KP) is evaluating six real estate investments. Management plans to buy the properties today and sell them five years from today. The following table summarizes the initial cost and the expected sale price for each property, as well as the appropriate discount rate based on the risk of each venture.\nKP has a total capital budget of $18,000,000 to invest in properties.\na. What is the IRR of each investment?\nb. What is the NPV of each investment?\nc. Given its budget of $18,000,000, which properties should KP choose?\nd. Explain why the profitability index method could not be used if KP’s budget were $12,000,000 instead. Which properties should KP choose in this case?",
"ru": "Kaimalino: 6 объектов, покупка сегодня, продажа через 5 лет; бюджет $18 млн. (a) IRR? (b) NPV? (c) Что выбрать? (d) Почему PI не работает при бюджете $12 млн, и что выбрать тогда?",
"table": [
[
"Объект",
"Стоимость",
"Продажа (год 5)",
"r",
"IRR",
"NPV",
"PI"
],
[
"Mountain Ridge",
"$3,000,000",
"$18,000,000",
"15%",
"43.1%",
"$5,949,181",
"1.98"
],
[
"Ocean Park Estates",
"$15,000,000",
"$75,500,000",
"15%",
"38.2%",
"$22,536,844",
"1.50"
],
[
"Lakeview",
"$9,000,000",
"$50,000,000",
"15%",
"40.9%",
"$15,858,837",
"1.76"
],
[
"Seabreeze",
"$6,000,000",
"$35,500,000",
"8%",
"42.7%",
"$18,160,703",
"3.03"
],
[
"Green Hills",
"$3,000,000",
"$10,000,000",
"8%",
"27.2%",
"$3,805,832",
"1.27"
],
[
"West Ranch",
"$9,000,000",
"$46,500,000",
"8%",
"38.9%",
"$22,647,119",
"2.52"
]
],
"steps": [
{
"h": "IRR = (цена продажи/стоимость)^(1/5) − 1; NPV = продажа/(1+r)^5 − стоимость; PI = NPV/стоимость",
"f": "",
"r": ""
},
{
"h": "Сортируем по PI",
"f": "Seabreeze 3.03; West Ranch 2.52; Mountain Ridge 1.98; Lakeview 1.76; …",
"r": ""
},
{
"h": "(c) Бюджет $18 млн",
"f": "6 + 9 + 3 = 18",
"r": "Seabreeze, West Ranch, Mountain Ridge"
},
{
"h": "(d) Бюджет $12 млн: по PI взяли бы Seabreeze (6), дальше West Ranch (9) не влезает → бюджет не используется полностью",
"f": "Mountain Ridge + West Ranch = 12; NPV 5.95 + 22.65",
"r": "Mountain Ridge и West Ranch"
}
],
"ans": "(c) Seabreeze, West Ranch, Mountain Ridge; (d) PI не использует бюджет полностью → Mountain Ridge и West Ranch"
},
{
"id": "7-32",
"ch": 7,
"en": "Orchid Biotech Company is evaluating several development projects for experimental drugs. Although the cash flows are difficult to forecast, the company has come up with the following estimates of the initial capital requirements and NPVs for the projects. Given a wide variety of staffing needs, the company has also estimated the number of research scientists required for each development project (all cost values are given in millions of dollars).\na. Suppose that Orchid has a total capital budget of $60 million. How should it prioritize these projects?\nb. Suppose in addition that Orchid currently has only 12 research scientists and does not anticipate being able to hire any more in the near future. How should Orchid prioritize these projects?\nc. If instead, Orchid had 15 research scientists available, explain why the profitability index ranking cannot be used to prioritize projects. Which projects should it choose now?",
"ru": "Orchid Biotech (млн $): I — капитал 10, NPV 10.1, учёных 2; II — 15, 19.0, 3; III — 15, 22.0, 4; IV — 20, 25.0, 3; V — 30, 60.2, 12. (a) Бюджет $60 млн? (b) Плюс только 12 учёных? (c) Если 15 учёных?",
"table": [
[
"Проект",
"Капитал",
"NPV",
"Учёные"
],
[
"I",
"10",
"10.1",
"2"
],
[
"II",
"15",
"19.0",
"3"
],
[
"III",
"15",
"22.0",
"4"
],
[
"IV",
"20",
"25.0",
"3"
],
[
"V",
"30",
"60.2",
"12"
]
],
"steps": [
{
"h": "PI = NPV/капитал",
"f": "I 1.01; II 1.27; III 1.47; IV 1.25; V 2.01",
"r": ""
},
{
"h": "(a) По PI: V (30) + III (15) + II (15) = 60",
"f": "бюджет использован полностью",
"r": "V, III, II"
},
{
"h": "(b) NPV на учёного",
"f": "IV 8.3; II 6.3; III 5.5; I 5.1; V 5.0",
"r": ""
},
{
"h": "IV + II + III + I = 3 + 3 + 4 + 2 = 12 учёных, капитал 60",
"f": "",
"r": "IV, II, III, I"
},
{
"h": "(c) 15 учёных: PI не исчерпывает ограничение точно",
"f": "V + IV: 12 + 3 = 15, NPV 85.2",
"r": "V и IV"
}
],
"ans": "(a) V, III, II; (b) IV, II, III, I; (c) PI нельзя — ограничение не используется полностью; выбрать V и IV"
}
];
