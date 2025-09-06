const mongoose = require('mongoose');
const Schema = mongoose.Schema;
let bookingSchema = new Schema({
 name: {
 type: String,
 required:true
 },
 ename: {
 type: String,
 required: true
 },
 dates: {
    type: Date,
    required: true
 },
 seatno: {
 type: Number
 },
 price:{
    type:Number,
    required: true
 }
})
module.exports = mongoose.model('Booking', bookingSchema)