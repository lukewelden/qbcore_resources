local QBCore = exports['qb-core']:GetCoreObject()

local activeRequests = {}

-- Store ride request and broadcast to drivers
RegisterNetEvent("downtownCab:server:RequestTaxi", function(request)
   
	local src = source
	
    activeRequests[src] = request

    -- Broadcast to all taxi drivers
    TriggerClientEvent("downtownCab:SendAllRequests", -1, activeRequests)
	
end)

-- Cancel ride request
RegisterNetEvent("downtownCab:Server:CancelTaxi", function()
    local src = tonumber(source)
    print("Canceling taxi for player: " .. src)
	print(json.encode(activeRequests[src]))

    -- Check if there's an active request for this player
    if activeRequests[src] then
        print("Active request found for player " .. src .. ", removing from list.")
        activeRequests[src] = nil
    else
        print("No active request found for player " .. src)
    end

    -- After modifying the active requests table, print it
    print("Updated active requests table: " .. json.encode(activeRequests))

    -- Broadcast the updated table to all clients
	TriggerClientEvent("downtownCab:SendAllRequests", -1, activeRequests)
    --TriggerClientEvent("downtownCab:Client:SendCancelRequests", -1, activeRequests)
end)

-- Accept ride
RegisterNetEvent("downtownCab:Server:AcceptTaxiRequest", function(targetId)
    local src = source
	local targetId = tonumber(targetId)
    local request = activeRequests[targetId]
    
    if request then
        TriggerClientEvent("downtownCab:Client:SetGPS", src, request.coords)
		TriggerClientEvent("downtownCab:Client:RideAccepted", targetId, request.name, request.coords)
		activeRequests[targetId] = nil
		TriggerClientEvent("downtownCab:SendAllRequests", -1, activeRequests)
    end
	
end)

-- For driver who just opened their phone/tab
RegisterNetEvent("downtownCab:GetActiveRequests", function()
    local src = source
    TriggerClientEvent("downtownCab:SendAllRequests", -1, activeRequests)
end)