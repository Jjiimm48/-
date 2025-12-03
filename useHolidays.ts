
import { useMemo } from 'react';
import { Event } from '../types';

export const useHolidays = (year: number): Event[] => {
  return useMemo(() => {
    const holidays: Event[] = [];

    const addHoliday = (date: string, title: string) => {
      holidays.push({
        id: `holiday-${date}`,
        title,
        date,
        category: 'holiday',
        isReadOnly: true,
      });
    };

    // Fixed holidays
    addHoliday(`${year}-01-01`, 'Πρωτοχρονιά');
    addHoliday(`${year}-01-06`, 'Θεοφάνεια');
    addHoliday(`${year}-03-25`, '25η Μαρτίου');
    addHoliday(`${year}-05-01`, 'Πρωτομαγιά');
    addHoliday(`${year}-08-15`, 'Κοίμηση της Θεοτόκου');
    addHoliday(`${year}-10-28`, '28η Οκτωβρίου');
    addHoliday(`${year}-12-25`, 'Χριστούγεννα');
    addHoliday(`${year}-12-26`, 'Σύναξη της Θεοτόκου');

    // Movable holidays (Orthodox Easter calculation)
    const getOrthodoxEaster = (y: number) => {
        const a = y % 4;
        const b = y % 7;
        const c = y % 19;
        const d = (19 * c + 15) % 30;
        const e = (2 * a + 4 * b - d + 34) % 7;
        const month = Math.floor((d + e + 114) / 31);
        const day = ((d + e + 114) % 31) + 1;
        
        const date = new Date(y, month - 1, day);
        // Julian to Gregorian adjustment (+13 days for 1900-2099)
        date.setDate(date.getDate() + 13);
        return date;
    };

    const easter = getOrthodoxEaster(year);
    const formatDate = (date: Date) => {
        const y = date.getFullYear();
        const m = (date.getMonth() + 1).toString().padStart(2, '0');
        const d = date.getDate().toString().padStart(2, '0');
        return `${y}-${m}-${d}`;
    };
    
    // Clean Monday (48 days before Easter)
    const cleanMonday = new Date(easter);
    cleanMonday.setDate(easter.getDate() - 48);
    addHoliday(formatDate(cleanMonday), 'Καθαρά Δευτέρα');

    // Good Friday (2 days before Easter)
    const goodFriday = new Date(easter);
    goodFriday.setDate(easter.getDate() - 2);
    addHoliday(formatDate(goodFriday), 'Μεγάλη Παρασκευή');

    // Easter Sunday
    addHoliday(formatDate(easter), 'Κυριακή του Πάσχα');

    // Easter Monday (1 day after Easter)
    const easterMonday = new Date(easter);
    easterMonday.setDate(easter.getDate() + 1);
    addHoliday(formatDate(easterMonday), 'Δευτέρα του Πάσχα');

    // Holy Spirit (50 days after Easter)
    const holySpirit = new Date(easter);
    holySpirit.setDate(easter.getDate() + 50);
    addHoliday(formatDate(holySpirit), 'Αγίου Πνεύματος');

    return holidays;
  }, [year]);
};
