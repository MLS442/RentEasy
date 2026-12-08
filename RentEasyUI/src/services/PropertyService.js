async function getProperties() {
    const url = "https://localhost:7130/Properties"
    const token = localStorage.getItem('token')

    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })

    return response
}

const PropertyService = {getProperties};
export default PropertyService;