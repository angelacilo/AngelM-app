<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="csrf-token" content="{{ csrf_token() }}" />
    <title>Submit Profile</title>
    <link href="{{ mix('css/app.css') }}" rel="stylesheet">
    <style>
        body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; background: #eebbd9ff; margin: 0; }
    </style>
</head>
<body>
    <div id="app"></div>

    <script src="{{ mix('js/submitform.js') }}" defer></script>
</body>
</html>
