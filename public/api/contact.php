<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function json_response(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function single_line(string $value): string
{
    return trim(str_replace(["\r", "\n"], ' ', strip_tags($value)));
}

function email_header(string $value): string
{
    return str_replace(["\r", "\n"], '', $value);
}

function utf8_header(string $value): string
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(405, ['ok' => false, 'message' => 'Method not allowed']);
}

$honeypot = trim((string)($_POST['company'] ?? ''));
if ($honeypot !== '') {
    json_response(200, ['ok' => true]);
}

$name = single_line((string)($_POST['name'] ?? ''));
$phone = single_line((string)($_POST['phone'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$projectType = single_line((string)($_POST['projectType'] ?? ''));
$message = trim(strip_tags((string)($_POST['message'] ?? '')));

if ($name === '' || $phone === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(422, ['ok' => false, 'message' => 'Invalid form data']);
}

$to = 'info@living-smart.pl';
$from = 'info@living-smart.pl';
$subject = 'Nowe zapytanie ze strony living-smart.pl';
$body = implode("\r\n", [
    'Nowe zapytanie z formularza living-smart.pl',
    '',
    'Imię i nazwisko: ' . $name,
    'Telefon: ' . $phone,
    'Email: ' . $email,
    'Typ inwestycji: ' . $projectType,
    '',
    'Wiadomość:',
    $message,
]);

$headers = implode("\r\n", [
    'From: ' . utf8_header('Living Smart') . ' <' . $from . '>',
    'Reply-To: ' . utf8_header($name) . ' <' . email_header($email) . '>',
    'Return-Path: ' . $from,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . phpversion(),
]);

$sent = mail($to, utf8_header($subject), $body, $headers, '-f ' . $from);

if (!$sent) {
    error_log('Living Smart contact form: mail() returned false');
    json_response(500, ['ok' => false, 'message' => 'Mail delivery failed']);
}

json_response(200, ['ok' => true]);
