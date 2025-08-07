local QBCore = exports['qb-core']:GetCoreObject()


RegisterNUICallback("openApp", function(data, cb)
    if data.app == "downtown-cab" then
        local PlayerData = QBCore.Functions.GetPlayerData()
        local jobInfo = PlayerData.job
        local job = jobInfo.label or jobInfo.name
        local onDuty = jobInfo.onduty

        -- Send the data to JS
        SendNUIMessage({
            action = "LoadJobStatus",
            app = "downtown-cab",
            job = job,
            onDuty = onDuty
        })

        cb('ok')
    end
	
	
	
end)


RegisterNUICallback("GetFilteredAlerts", function(_, cb)
    local apps = QB and QB.Phone and QB.Phone.Config and QB.Phone.Config.Applications
    local filteredApps = {}

    if apps then
        for appName, appData in pairs(apps) do
            if appData.Alerts and appData.Alerts > 0 then
                table.insert(filteredApps, {
                    app = appData.app,
                    alerts = appData.Alerts
                })
            end
        end   
    end

    cb(filteredApps)
end)

-- Send taxi request to server
RegisterNUICallback("RequestTaxi", function(_, cb)

	local playerPed = PlayerPedId()
    local coords = GetEntityCoords(playerPed)
	local player = QBCore.Functions.GetPlayerData()
	local playerName = player.charinfo.firstname .. " " .. player.charinfo.lastname
	local playerId = GetPlayerServerId(PlayerId())
	
	
	local streetHash, crossingHash = GetStreetNameAtCoord(coords.x, coords.y, coords.z)
	local streetName = GetStreetNameFromHashKey(streetHash)
	
	local request = {
        id = playerId,
        name = playerName,
        streetname = streetName,
		coords = vector3(coords.x, coords.y, coords.z)  -- This is a vector3 in FiveM
    }
	
	--print("requested Taxi: " , playerName , " : " , playerId, " : ", streetName)
    TriggerServerEvent("downtownCab:server:RequestTaxi", request)
	
	TriggerEvent('QBCore:Notify', "A ride has been requested by " .. playerName .. ". To accept, please use the downtown cab app", "primary")
	

    cb("ok")
	
end)

RegisterNetEvent("downtownCab:SendAllRequests", function(requests)
    -- Send the request data to the NUI frontend (JavaScript)
	-- print(json.encode(requests))
	
    SendNUIMessage({
        app = "downtown-cab",
        action = "UpdateRequests",
        data = requests
    })
end)

-- Cancel taxi
RegisterNUICallback("CancelTaxi", function(_, cb)
    TriggerServerEvent("downtownCab:Server:CancelTaxi")
	cb("ok")
end)

-- Accept ride (driver)
RegisterNUICallback("AcceptRide", function(data, cb)
    TriggerServerEvent("downtownCab:Server:AcceptTaxiRequest", data.customerId, data.coords)
    cb("ok")
end)


RegisterNetEvent("downtownCab:Client:RideAccepted", function(driverName, coords)
    
	TriggerEvent('QBCore:Notify', "Your ride has been accepted! Driver: " .. driverName .. " is on their way.", "success")
	
	SendNUIMessage({
        app = "downtown-cab",
        action = "Accepted-Return-Default",
    })

end)


RegisterNetEvent("downtownCab:Client:SetGPS", function(coords)
    SetNewWaypoint(coords.x, coords.y)
end)