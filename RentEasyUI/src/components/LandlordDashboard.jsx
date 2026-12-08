import { useState, useEffect } from 'react'
import TicketService from '../services/TicketService'
import TenantService from '../services/TenantService'
import PropertyService from '../services/PropertyService'

export const LandlordDashboard = ({ name }) => {

    const [tickets, setTickets] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [tenants, setTenants] = useState([])
    const [properties, setProperties] = useState([])

    useEffect(() => {
        async function loadDashboard() {

            async function getTickets() {
                try {
                    const response = await TicketService.getTickets()
                    if (!response.ok) throw new Error(`Response Status: ${response.status}`)
                    const result = await response.json()
                    setTickets(result)
                } catch (error) {
                    console.error('Failed to fetch the tickets:', error)
                    alert("Could not load the tickets. Please try again.")
                }
            }

            async function getTenants() {
                try {
                    const response = await TenantService.getTenants()
                    if (!response.ok) throw new Error(`Response Status: ${response.status}`)
                    const result = await response.json()
                    setTenants(result)
                } catch (error) {
                    console.error('Failed to fetch the tenants:', error)
                    alert("Could not load the tenants. Please try again.")
                }
            }

            async function getProperties() {
                try {
                    const response = await PropertyService.getProperties()
                    if (!response.ok) throw new Error(`Response Status: ${response.status}`)
                    const result = await response.json()
                    setProperties(result)
                } catch (error) {
                    console.error('Failed to fetch the properties:', error)
                    alert("Could not load your properties. Please try again.")
                }
            }

            await Promise.all([getTickets(), getTenants(), getProperties()])

            setIsLoading(false);
        }

        loadDashboard();
    }, []);

    async function handleFixTicket(ticketToUpdate) {
        const updatedTicket = { ...ticketToUpdate, status: "Fixed" }

        try {
            const response = await TicketService.FixTicket(updatedTicket)

            if (!response.ok) throw new Error(`Response Status: ${response.status}`)
            setTickets(prevTickets => prevTickets.map(t =>
                t.ticketId === ticketToUpdate.ticketId ? { ...t, status: "Fixed" } : t))
        } catch (error) {
            console.error("Failed to fix ticket:", error)
            alert("Could not update the ticket. Please try again.")
        }
    }

    async function deleteTicket(id) {
        try {
            const response = await TicketService.deleteTicket(id)
            if (!response.ok) throw new Error(`Response Status: ${response.status}`)
            setTickets(prevTickets => prevTickets.filter(t => t.ticketId !== id))
        } catch (error) {
            console.error("Failed to delete the ticket:", error)
            alert("Could not delete the ticket. Please try again.")
        }
    }

    if (isLoading) {
        return (
            <div>
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <>
            <h2>Hello {name} </h2>

            <div>
                <h2>Tickets List</h2>
            </div>

            <ul>
                {tickets.map(t => (<li key={t.ticketId}>
                    {t.ticketId},
                    {t.tenantFullName},
                    {t.subject},
                    {t.description},
                    {t.status},   <button onClick={() => handleFixTicket(t)}>Mark as fixed</button> <button onClick={() => deleteTicket(t.ticketId)}> Delete</button>
                </li>))}
            </ul> <br />

            <div>
                <h2>Tenants List</h2>
            </div>

            <ul>
                {tenants.map(t => (<li key={t.tenantId}>
                    {t.tenantId},
                    {t.fullName},
                    {t.address},
                    {t.email},
                    {t.phone},
                    {t.birthDate}
                </li>))}
            </ul>

            <div>
                <h2>Properties List</h2>
            </div>

            <ul>
                {properties.map(p => (<li key={p.propertyId}>
                    {p.propertyId},
                    {p.address},
                    {p.price},
                    {p.bedrooms},
                    {p.leaseEndDate}
                </li>))}
            </ul>
        </>
    )
}