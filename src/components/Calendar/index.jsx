import { Component } from "react";
import {
  getDate,
  getDay,
  startOfMonth,
  startOfWeek,
  endOfMonth,
  getWeek,
  getYear,
  addDays,
  parse,
  isEqual,
  isSameMonth,
} from "date-fns";
import styles from "./Calendar.module.sass";

const WEEK_DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

class Calendar extends Component {
  constructor(props) {
    super(props);

    this.state = {
      currentDate: new Date(),
      date: new Date(),
    };
  }

  render() {
    const { date, currentDate } = this.state;

    // поточне число
    const currentDay = getDate(currentDate);
    // день тижня
    const currentWeekday = WEEK_DAYS[getDay(currentDate)];

    // номер початкового тижня місяця (як тиждень першого дня місяці)
    const startWeek = getWeek(startOfMonth(date));
    // номер кінцевого тижня місяця (як тиждень останнього дня місяці)
    const endWeek = getWeek(endOfMonth(date));

    const monthDays = [];

    for (let i = startWeek; i <= endWeek; i++) {
      const weekDays = [];

      // отримати дату першого дня тижня по номеру тижня
      let startWeekDay = startOfWeek(
        parse(`${i}`, "w", new Date(getYear(date), 0, 1))
      );

      // отримати всі 7 дат тижня по першому дню тижня
      for (let j = 0; j < 7; j++) {
        weekDays.push(getDate(addDays(startWeekDay, j)));
      }
      monthDays.push(weekDays);
    }

    // перевірка, чи співпадають 2 дати (щоб підсвітити поточну дату в календарі)
    const isDateEqual1 = isEqual(currentDate, new Date(2022, 0, 7));
    const isDateEqual2 = isEqual(currentDate, currentDate);

    // перевірка, чи відноситься дата до виводимого справа місяця
    // (щоб відображати дати поточного місяця і не відображати або притіняти дати попереднього/наступного місяців)
    const isTheSameMonth1 = isSameMonth(date, new Date(2021, 0, 7));
    const isTheSameMonth2 = isSameMonth(date, new Date(2023, 0, 7));

    return (
      <>
        <div className={styles.calendar}>
          <div className={styles.leftPanel}>
            <div className={styles.todayInfo}>
              <div className={styles.dayNumber}>{currentDay}</div>
              <div className={styles.weekDay}>{currentWeekday}</div>
            </div>
          </div>

          <div className={styles.rightPanel}>
            <div className={styles.header}>
              <div className={styles.currentInfo}>
                {currentWeekday}{" "}
                {date.toLocaleString("en-US", { month: "long" })}{" "}
                {getYear(date)}
              </div>
            </div>

            <div className={styles.weekDays}>
              {WEEK_DAYS.map((day) => (
                <div key={day} className={styles.weekDay}>
                  {day}
                </div>
              ))}
            </div>

            <div className={styles.monthGrid}>
              {monthDays.map((week, i) => (
                <div key={i} className={styles.weekRow}>
                  {week.map((day, j) => {
                    const dayDate = new Date(
                      getYear(date),
                      date.getMonth(),
                      day
                    );
                    const isToday = isEqual(
                      dayDate,
                      new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth(),
                        currentDay
                      )
                    );

                    return (
                      <div
                        key={j}
                        className={`${styles.dayCell} ${
                          isToday ? styles.today : ""
                        }`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Calendar;
