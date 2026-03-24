const moment = require('moment');

export const diffForHumans = (date, lang) => {
  return moment(date).locale(lang).fromNow();
};