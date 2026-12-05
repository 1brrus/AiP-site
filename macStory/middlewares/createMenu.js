var Part = require("../models/part.js").Part;

module.exports = async function (req, res, next) {
    res.locals.nav = [];

    var menu = await Part.find({}, { _id: 0, title: 1, short: 1 });
    console.log(menu);
    if (menu.length != 0) {
        res.locals.nav = menu;
    }
    next();
};
