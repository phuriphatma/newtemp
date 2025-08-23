
        // Tabs logic for main app and weight calculator
        function openMainTab(evt, tabName) {
            var i, tabcontent, tablinks;
            tabcontent = document.querySelectorAll('.tabcontent');
            for (i = 0; i < tabcontent.length; i++) {
                tabcontent[i].style.display = "none";
            }
            tablinks = document.querySelectorAll('.tablinks');
            for (i = 0; i < tablinks.length; i++) {
                tablinks[i].className = tablinks[i].className.replace(" active", "");
            }
            document.getElementById(tabName).style.display = "block";
            evt.currentTarget.className += " active";
        }

        // Weight delta calculator logic
        function updateWeightDelta() {
            const birth = Number(document.getElementById('birthWeight').value);
            const current = Number(document.getElementById('currentWeight').value);
            const yesterday = Number(document.getElementById('yesterdayWeight').value);
            let percentDelta = '';
            let dailyDelta = '';
            if (birth > 0 && current > 0) {
                percentDelta = (((current - birth) / birth) * 100).toFixed(2);
            }
            if (current > 0 && yesterday > 0) {
                dailyDelta = (current - yesterday).toFixed(2);
            }
            let out = '';
            out += `<div><strong>Birth weight:</strong> ${birth || '-'} g</div>`;
            out += `<div><strong>Current weight:</strong> ${current || '-'} g</div>`;
            out += `<div><strong>Yesterday's weight:</strong> ${yesterday || '-'} g</div>`;
            out += `<div style='margin-top:8px;'><strong>Delta from birth:</strong> ${percentDelta !== '' ? percentDelta + ' %' : '-'} </div>`;
            out += `<div><strong>Change from yesterday:</strong> ${dailyDelta !== '' ? dailyDelta + ' g' : '-'} </div>`;
            document.getElementById('weightDeltaResult').innerHTML = out;
        }

        window.addEventListener('DOMContentLoaded', function () {
            document.getElementById('defaultMainTab').click();
            ['birthWeight', 'currentWeight', 'yesterdayWeight'].forEach(id => {
                var el = document.getElementById(id);
                if (el) el.addEventListener('input', updateWeightDelta);
            });
            updateWeightDelta();
        });
    