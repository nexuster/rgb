const colors = document.getElementsByClassName('color');
const colorPicker = document.getElementById('colorPicker');
const update = document.getElementById('update');

function hexToRgb(hex) {
    const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return match
        ? [parseInt(match[1], 16), parseInt(match[2], 16), parseInt(match[3], 16)]
        : [0, 0, 0];
}

update.addEventListener('click', function (e) {
    if (e) {
        drawColors(false);
    }
});

colorPicker.addEventListener('input', function (e) {
    if (e) {
        drawColors(true);
    }
});

const canvas = document.getElementById('visual');
function drawColors(inputColor) {
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, width, height);

    const rgbValues = inputColor
        ? hexToRgb(colorPicker.value)
        : Array.from(colors).map((c) => Math.max(0, Math.min(255, Number(c.value))));

    const colorStrings = [
        `rgba(255,0,0,${rgbValues[0] / 255})`,
        `rgba(0,255,0,${rgbValues[1] / 255})`,
        `rgba(0,0,255,${rgbValues[2] / 255})`
    ];

    for (let i = 0; i < 3; i++) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = colorStrings[i];
        var perc = Math.round((rgbValues[i] / 255)*100)
        const str = [
            'RED',
            'GREEN',
            'BLUE'
        ]
        ctx.fillRect(i * 80, i * 80, width, height/1.5);

        ctx.direction = 'rtl'
        ctx.font = '48px Calibri'
        ctx.fillStyle = 'black'
        ctx.globalCompositeOperation = 'darken';
        ctx.fillText(`${perc}% ${str[i]}`, width - 15, ((i+1)*80)-20)
    }
    ctx.fillText(`FULL COLOR`, width - 15, ((4)*80)-20)
}
