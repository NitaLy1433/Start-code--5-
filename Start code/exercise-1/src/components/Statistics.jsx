function Statistics({ results }) {
  
    const calculateStats = () => {
        const scores = results.map(student => student.score);
        const min = Math.min(...scores);
        const max = Math.max(...scores);
        const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
        
        return {
            min,
            max,
            average: average.toFixed(2)
        };
    };

    const stats = calculateStats();

    return (
        <div style={{
            marginTop: '1rem',
            padding: '0.5rem',
            borderTop: '1px solid var(--main-color)',
            display: 'flex',
            justifyContent: 'space-around',
            fontSize: '0.9rem'
        }}>
            <div>Average: <span style={{color: 'var(--main-color)'}}>{stats.average}</span></div>
            <div>Min: <span style={{color: 'var(--secondary-color)'}}>{stats.min}</span></div>
            <div>Max: <span style={{color: 'var(--main-color)'}}>{stats.max}</span></div>
        </div>
    );
}

export default Statistics;