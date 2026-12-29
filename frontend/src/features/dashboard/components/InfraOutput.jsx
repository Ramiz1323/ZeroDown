export function InfraOutput({ result, loading }) {
    if (loading) {
        return <div>Probing endpoint...</div>
    }
    if(!result) {
        return null;
    }

    return(
        <pre>
            {JSON.stringify(result, null, 2)}
        </pre>
    )
}