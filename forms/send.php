<?php
$token = "8115519916:AAHvJ5AQ91ryXoGFaV-MsN7yqCTgQ8UoVM4";
$chat_id = "780514846";

$name = $_POST['name'];
$phone = $_POST['phone'];

$message = "📩 Нове повідомлення:\n👤 Ім'я: $name\n📞 Телефон: $phone";

$url = "https://api.telegram.org/bot$token/sendMessage";
$params = [
  'chat_id' => $chat_id,
  'text' => $message
];

file_get_contents($url . '?' . http_build_query($params));
?>