local QBCore = exports['qb-core']:GetCoreObject()

RegisterNUICallback("GetCurrentPower", function(_, cb)
    TriggerServerEvent("electrician:server:getGeneratorDetails")
    cb({}) -- Optional immediate NUI response
end)

RegisterNetEvent("phone:client:receivePower", function(generatorData)
    SendNUIMessage({
        type = "updateGeneratorData",
        data = generatorData
    })
end)


RegisterNetEvent("phone:client:powerloss", function(hasSignal)
	--print("got power out at qb-phone")
    SendNUIMessage({
		action = "setSignal",
		hasSignal = false
	})
end)


RegisterNetEvent("phone:client:powerrestore", function(hasSignal)
	--print("got power on at qb-phone")
    SendNUIMessage({
		action = "setSignal",
		hasSignal = true
	})
end)