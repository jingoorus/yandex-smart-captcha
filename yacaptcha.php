<?php
final class YaCaptcha
{
    private static $url = 'https://smartcaptcha.cloud.yandex.ru/validate';

    public static function validate(string $token): bool
    {
        if (!defined('YANDEX_CAPTCHA_SECRET')) {

            trigger_error('Не определен ключ яндекс капчи', E_USER_ERROR);
        }

        $ch = curl_init(self::$url);

        $args = [
            'secret' => YANDEX_CAPTCHA_SECRET,
            'token' => $token,
            'ip' => $_SERVER['REMOTE_ADDR'],
        ];

        curl_setopt($ch, CURLOPT_TIMEOUT, 1);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($args));
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

        $server_output = curl_exec($ch);
        $httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

        curl_close($ch);

        if ($httpcode !== 200) {

            trigger_error('Allow access due to an error: code='. $httpcode . '; message=' . $server_output, E_USER_ERROR);
        }

        $resp = json_decode($server_output);
        return $resp->status === "ok";
    }
}
