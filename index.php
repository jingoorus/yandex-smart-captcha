<?php
require_once __DIR__ . '/yacaptcha.php';

if (!YaCaptcha::validate($_POST['ya_captcha'])) {

   throw new Exception('Обновите страницу и попробуйте еще раз');
}
