import {loadJSON, saveJSON, readdir} from './helpers';

function process(data, calendar, postfix) {

    const filteredData = data.filter(item =>
        item.id.endsWith(`.${calendar}`) || item.id.includes(`.${calendar}.`)
    );

    saveJSON(`build/data/timetable-${postfix}.json.gz`, filteredData);

    console.log(`${calendar} train timetable data was loaded`);
}

export default async function(railwayLookup) {

    const files = await readdir('data/train-timetables');

    // Keep only the timetables of railways defined in railways.json; the
    // client can't resolve the others and fails while initializing
    const data = [].concat(...await Promise.all(files.map(file =>
        loadJSON(`data/train-timetables/${file}`)
    ))).filter(item => railwayLookup[item.r]);

    process(data, 'Weekday', 'weekday');
    process(data, 'Saturday', 'saturday');
    process(data, 'Holiday', 'sunday-holiday');
    process(data, 'SaturdayHoliday', 'holiday');

}
