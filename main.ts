radio.onReceivedNumber(function (receivedNumber) {
    ivme = receivedNumber
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "Tumsek") {
        basic.showLeds(`
            # # # # #
            . . # . .
            . . # . .
            . . # . .
            . . # . .
            `)
    }
    if (receivedString == "Cukur") {
        basic.showLeds(`
            # # # # #
            # . . . .
            # . . . .
            # . . . .
            # # # # #
            `)
    }
})
let ivme = 0
radio.setTransmitPower(7)
radio.setFrequencyBand(0)
radio.setGroup(1)
serial.redirectToUSB()
basic.forever(function () {
    serial.writeValue("ivme", ivme)
})
