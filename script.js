// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Team info display
function showTeamInfo(teamName) {
    const teamData = {
        'Lakers': {
            name: 'Los Angeles Lakers',
            record: '45-20',
            coach: 'Darvin Ham',
            conference: 'Western'
        },
        'Warriors': {
            name: 'Golden State Warriors',
            record: '42-23',
            coach: 'Steve Kerr',
            conference: 'Western'
        }
    };

    const team = teamData[teamName];
    if (team) {
        alert(`${team.name}\nRecord: ${team.record}\nCoach: ${team.coach}\nConference: ${team.conference}`);
    }
}

// Live score updates simulation
function updateScores() {
    const liveScores = document.querySelectorAll('.status.live');
    liveScores.forEach(status => {
        const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
        const currentQuarter = status.textContent.split(' ')[1];
        const currentIndex = quarters.indexOf(currentQuarter);
        
        if (currentIndex < quarters.length - 1) {
            setTimeout(() => {
                status.textContent = `Live ${quarters[currentIndex + 1]}`;
            }, 5000);
        }
    });
}

// Initialize features when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateScores();
    
    // Add active navigation highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});