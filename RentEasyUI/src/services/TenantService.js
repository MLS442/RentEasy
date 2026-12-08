async function getTenants() {
    const url = "https://localhost:7130/Tenants"
    const token = localStorage.getItem('token')

    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })

    return response
}

const TenantService = {getTenants};
export default TenantService;