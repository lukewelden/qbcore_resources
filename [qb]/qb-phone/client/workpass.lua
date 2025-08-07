local QBCore = exports['qb-core']:GetCoreObject()


RegisterNUICallback("openApp", function(data, cb)
    if data.app == "workpass" then
        local PlayerData = QBCore.Functions.GetPlayerData()
        local jobInfo = PlayerData.job
        local job = jobInfo.label or jobInfo.name
        local gradeLabel = jobInfo.grade.name
        local onDuty = jobInfo.onduty

        -- Send the data to JS
        SendNUIMessage({
            action = "LoadJobStatus",
            app = "workpass",
            job = job,
            gradeLabel = gradeLabel,
            onDuty = onDuty
        })

        cb('ok')
    end
end)


RegisterNUICallback("ToggleDuty", function(_, cb)
    -- Trigger the server event to toggle the duty status
    TriggerServerEvent('QBCore:ToggleDuty')
	Citizen.Wait(500)
    -- After triggering the event, let's refresh the app with the updated data
    local PlayerData = QBCore.Functions.GetPlayerData()
    local jobInfo = PlayerData.job
    local job = jobInfo.name or jobInfo.name
    local gradeLabel = jobInfo.grade.name
    local onDuty = jobInfo.onduty
	
	if job == "lswp" then
        TriggerEvent("qb-electricianjob:client:onDuty")
    end

    -- Send updated job and duty status to the NUI (phone app)
    SendNUIMessage({
        action = 'LoadJobStatus',
        app = "workpass",
        job = job,
        gradeLabel = gradeLabel,
        onDuty = onDuty
    })

    -- Acknowledge the callback
    cb("ok")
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
    else
        print("❌ Could not find QB.Phone.Config.Applications")
    end

    cb(filteredApps)
end)
