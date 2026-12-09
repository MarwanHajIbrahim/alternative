<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function json_response($status, $payload)
{
    http_response_code($status);
    echo json_encode($payload, defined('JSON_UNESCAPED_UNICODE') ? JSON_UNESCAPED_UNICODE : 0);
    exit;
}

function safe_line($value)
{
    return trim(str_replace(array("\r", "\n"), ' ', strip_tags((string)$value)));
}

function safe_text($value)
{
    return trim(strip_tags((string)$value));
}

function email_header_value($value)
{
    return str_replace(array("\r", "\n"), '', (string)$value);
}

function utf8_subject($value)
{
    return '=?UTF-8?B?' . base64_encode((string)$value) . '?=';
}

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(405, array('ok' => false, 'message' => 'Method not allowed'));
}

$honeypot = isset($_POST['company']) ? trim((string)$_POST['company']) : '';
if ($honeypot !== '') {
    json_response(200, array('ok' => true));
}

$systems = safe_line(isset($_POST['systems']) ? $_POST['systems'] : '');
$wiringType = safe_line(isset($_POST['wiringType']) ? $_POST['wiringType'] : '');
$estimatedPrice = safe_line(isset($_POST['estimatedPrice']) ? $_POST['estimatedPrice'] : '00000 PLN netto + VAT');
$roomCount = safe_line(isset($_POST['roomCount']) ? $_POST['roomCount'] : '');
$corridorCount = safe_line(isset($_POST['corridorCount']) ? $_POST['corridorCount'] : '');
$bathroomCount = safe_line(isset($_POST['bathroomCount']) ? $_POST['bathroomCount'] : '');
$roomControlType = safe_line(isset($_POST['roomControlType']) ? $_POST['roomControlType'] : '');
$roomControlCount = safe_line(isset($_POST['roomControlCount']) ? $_POST['roomControlCount'] : '');
$alarmType = safe_line(isset($_POST['alarmType']) ? $_POST['alarmType'] : '');
$name = safe_line(isset($_POST['name']) ? $_POST['name'] : '');
$city = safe_line(isset($_POST['city']) ? $_POST['city'] : '');
$phone = safe_line(isset($_POST['phone']) ? $_POST['phone'] : '');
$email = trim((string)(isset($_POST['email']) ? $_POST['email'] : ''));
$estimateConsent = safe_line(isset($_POST['estimateConsent']) ? $_POST['estimateConsent'] : '');

if (
    $systems === '' ||
    $wiringType === '' ||
    $roomCount === '' ||
    $corridorCount === '' ||
    $bathroomCount === '' ||
    $roomControlType === '' ||
    $roomControlCount === '' ||
    $name === '' ||
    $city === '' ||
    $phone === '' ||
    $estimateConsent !== 'Tak' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    json_response(422, array('ok' => false, 'message' => 'Invalid form data'));
}

$traditionalWiringType = 'Tradycyjne z urządzeniami dopuszkowymi';
$wirelessAlarmType = 'Bezprzewodowy';
$detailLabels = array(
    'roomCount' => 'Ilość pomieszczeń (bez korytarzy)',
    'corridorCount' => 'Ilość korytarzy',
    'bathroomCount' => 'Ilość łazienek',
    'roomControlType' => 'Sposób kontroli pomieszczeń',
    'roomControlCount' => 'Ilość elementów kontroli pomieszczeń',
    'additionalRelayCount' => 'Pozostałe przekaźniki',
    'lightingOnOff' => 'Oświetlenie: obwody on/off',
    'lightingPhaseDimming' => 'Oświetlenie: obwody ściemniania fazowego',
    'lightingDali' => 'Oświetlenie: oprawy DALI',
    'lightingLedStrips' => 'Oświetlenie: obwody pasków LED',
    'blindPhaseMotors' => 'Rolety/żaluzje: silniki sterowane fazowo',
    'heatingFloorRooms' => 'Ogrzewanie: pomieszczenia ogrzewane podłogowo',
    'heatingLoops' => 'Ogrzewanie: pętle ogrzewania podłogowego',
    'heatingRadiators' => 'Ogrzewanie: kaloryfery',
    'multiroomZones' => 'Multiroom Audio: strefy',
    'alarmType' => 'Alarm: typ systemu',
    'alarmPirInside' => 'Alarm: czujniki PIR wewnętrzne',
    'alarmPetImmune' => 'Alarm: czujniki PIR ignorujące zwierzęta do 10 kg',
    'alarmPirOutside' => 'Alarm: czujniki PIR zewnętrzne',
    'alarmSmoke' => 'Alarm: czujki dymu',
    'alarmCarbonMonoxide' => 'Alarm: czujki czadu',
    'alarmNaturalGas' => 'Alarm: czujki gazu ziemnego',
    'alarmLpg' => 'Alarm: czujki gazu LPG',
    'alarmWallControllers' => 'Alarm: ścienne kontrolery',
    'alarmSirens' => 'Alarm: syreny',
    'alarmRemotes' => 'Alarm: piloty bezprzewodowe',
    'alarmPanicButtons' => 'Alarm: przyciski napadowe',
    'alarmFloodSensors' => 'Alarm: czujki zalania',
    'alarmReedSwitches' => 'Alarm: kontaktrony do obsługi',
    'alarmSmartHomeIntegration' => 'Alarm: integracja ze Smart Home',
    'cctvCameras' => 'CCTV: liczba kamer',
    'cctvPtz' => 'CCTV: kamery obrotowe',
    'cctvResolution' => 'CCTV: technologia',
    'cctvRetention' => 'CCTV: długość zapisu danych',
    'networkSockets' => 'Sieć: gniazdka sieciowe',
    'networkAccessPoints' => 'Sieć: access pointy',
    'gateMotors' => 'Brama/garaż: silniki do kontroli',
    'intercomMountType' => 'Wideodomofon: rodzaj montażu',
    'intercomAccessMethods' => 'Wideodomofon: sposoby kontroli'
);

$detailLines = array();
foreach ($detailLabels as $key => $label) {
    if ($key === 'lightingDali' && $wiringType === $traditionalWiringType) {
        continue;
    }

    if (($key === 'alarmNaturalGas' || $key === 'alarmLpg') && $alarmType === $wirelessAlarmType) {
        continue;
    }

    $value = safe_line(isset($_POST[$key]) ? $_POST[$key] : '');
    if ($value !== '') {
        $detailLines[] = $label . ': ' . $value;
    }
}

if (count($detailLines) === 0) {
    $detailLines[] = 'Brak dodatkowych szczegółów.';
}

$technicalNotes = array();
if ($alarmType !== '') {
    $technicalNotes[] = 'System alarmowy: w przypadku wariantu przewodowego wycena zakłada podłączenie kontaktronów wbudowanych w drzwi i okna. W wariancie bezprzewodowym wycena zakłada montaż bezprzewodowych kontaktronów.';
}

$technicalNoteLines = array();
if (count($technicalNotes) > 0) {
    $technicalNoteLines = array_merge(array(
        '',
        'Adnotacje techniczne:'
    ), $technicalNotes);
}

$summaryLines = array_merge(array(
    'Wstępna kwota: ' . $estimatedPrice,
    'Zakres systemu: ' . $systems,
    'Rodzaj okablowania: ' . $wiringType,
    '',
    'Szczegóły techniczne:'
), $detailLines, $technicalNoteLines, array(
    '',
    'Dane kontaktowe:',
    'Imię: ' . $name,
    'Miejscowość: ' . $city,
    'Telefon: ' . $phone,
    'Email: ' . $email,
    'Zgoda na analizę i przesłanie kopii: ' . $estimateConsent,
    '',
    'Adnotacja VAT:',
    '23% VAT lub 8% VAT gdy prace dotyczą budynków lub lokali mieszkalnych objętych społecznym programem mieszkaniowym, takich jak domy do 300 m² i mieszkania do 150 m².'
));

$to = 'info@living-smart.pl';
$from = 'info@living-smart.pl';
$subject = 'Nowa wycena Smart Home - living-smart.pl';
$body = implode("\r\n", array_merge(array(
    'Nowe zapytanie z kreatora wyceny living-smart.pl',
    ''
), $summaryLines));

$headers = implode("\r\n", array(
    'From: ' . utf8_subject('Living Smart') . ' <' . $from . '>',
    'Reply-To: ' . utf8_subject($name) . ' <' . email_header_value($email) . '>',
    'Return-Path: ' . $from,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . phpversion()
));

$sent = mail($to, utf8_subject($subject), safe_text($body), $headers, '-f ' . $from);

$customerSubject = 'Kopia wstępnej wyceny Smart Home - Living Smart';
$customerBody = implode("\r\n", array_merge(array(
    'Dzień dobry,',
    '',
    'Dziękujemy za wypełnienie kreatora wyceny Living Smart.',
    'Poniżej przesyłamy kopię informacji podanych w formularzu.',
    ''
), $summaryLines, array(
    '',
    'Pozdrawiamy,',
    'Living Smart',
    'info@living-smart.pl',
    '502 699 604'
)));

$customerHeaders = implode("\r\n", array(
    'From: ' . utf8_subject('Living Smart') . ' <' . $from . '>',
    'Reply-To: Living Smart <' . $from . '>',
    'Return-Path: ' . $from,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . phpversion()
));

$customerSent = false;
if ($sent) {
    $customerSent = mail(
        email_header_value($email),
        utf8_subject($customerSubject),
        safe_text($customerBody),
        $customerHeaders,
        '-f ' . $from
    );
}

if (!$sent) {
    error_log('Living Smart estimate form: owner mail failed');
    json_response(500, array('ok' => false, 'message' => 'Mail delivery failed'));
}

if (!$customerSent) {
    error_log('Living Smart estimate form: customer copy failed');
}

json_response(200, array('ok' => true, 'customerCopySent' => (bool)$customerSent));
