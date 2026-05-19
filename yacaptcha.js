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

    static _captchas = []

    static _defaultWidgetPropertyName = 'yaCaptchaWidgetId'

    static validate(cb, widgetId)//Статический метод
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

    static getResponse (widgetId)
    {
        if (!window.smartCaptcha) {

            return false
        }

        if (typeof widgetId == 'undefined') {

            widgetId = window[this._defaultWidgetPropertyName]
        }

        return window.smartCaptcha.getResponse(widgetId)
    }

    static getCaptchas()
    {
        return this._captchas
    }

    static getWidgetId(selector)
    {
        return this._captchas[selector]
    }
}
