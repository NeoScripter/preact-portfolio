<!doctype html>
<html class="overflow-x-clip" lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />

    <style>
        html {
            background-color: oklch(1 0 0);
        }

        html.dark {
            background-color: oklch(0.145 0 0);
        }
    </style>

    @vite('resources/js/app.tsx')
    @routes
    @inertiaHead
</head>

<body class="overflow-x-clip min-h-screen">
    @inertia
</body>

</html>
