class YaCaptcha
{
    constructor(selector, sitekey)
    {
        if (!window.smartCaptcha
            || typeof sitekey == 'undefined'
            || typeof selector == 'undefined') {

            return false
        }

        YaCaptcha._captchas[selector] = window.smartCaptcha.render(selector, {
            sitekey: sitekey,
            invisible: true,
            hideShield: true
        })

        window[YaCaptcha._defaultWidgetPropertyName] = YaCaptcha._captchas[selector]//Последняя (или единственная) запишется в свойство window
    }
}

YaCaptcha._captchas = []//статическое, "приватное" свойство

YaCaptcha._defaultWidgetPropertyName = 'yaCaptchaWidgetId'

YaCaptcha.validate = function(cb, widgetId)//Статический метод
{
    if (!window.smartCaptcha) {

        return false
    }

    if (typeof widgetId == 'undefined') {

        widgetId = window[this._defaultWidgetPropertyName]
    }

    const smartCaptchaEventUnSubscribe = window.smartCaptcha.subscribe(widgetId, 'success', (token) => {

        cb(token)

        window.smartCaptcha.reset()

        smartCaptchaEventUnSubscribe()
    })

    window.smartCaptcha.execute()

    return true
}

YaCaptcha.getResponse = function(widgetId)
{
    if (!window.smartCaptcha) {

        return false
    }

    if (typeof widgetId == 'undefined') {

        widgetId = window[this._defaultWidgetPropertyName]
    }

    return window.smartCaptcha.getResponse(widgetId)
}

YaCaptcha.getCaptchas = function()
{
    return this._captchas
}

YaCaptcha.getWidgetId = function(selector)
{
    return this._captchas[selector]
}
