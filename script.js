
    <script>
        const btn = document.getElementById('orderBtn');

        btn.addEventListener('click', () => {
            if (btn.classList.contains('animate')) return;

            // Step 1: Truck slides in
            btn.classList.add('animate');

            // Step 2: Start engine and road lines after box drops
            setTimeout(() => {
                btn.classList.add('running');
            }, 1200);

            // Step 3: Drive off
            setTimeout(() => {
                btn.classList.remove('running');
                btn.classList.add('done');
            }, 3000);

            // Optional: Reset button after animation
            setTimeout(() => {
                btn.classList.remove('animate', 'done');
            }, 6000);
        });
    </script>