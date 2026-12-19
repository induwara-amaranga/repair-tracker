-- Reference data the app needs from day one (guide 6.3, 11.1), plus a simple abuse limit.

insert into public.component_categories (id, name, spec_schema, verify_checklist, safety_level) values
('run_capacitor', 'Motor-run capacitor',
 '{"capacitance_uf":{"type":"number","required":true},"voltage_vac":{"type":"number","required":true},"tolerance_pct":{"type":"number"},"terminals":{"type":"string"},"max_temp_c":{"type":"number"},"diameter_mm":{"type":"number"},"height_mm":{"type":"number"}}',
 array['Capacitance (µF) is identical','Voltage rating is equal or higher','Terminal count and type match','Fits the mounting space (diameter/height)','Operating temperature rating is equal or higher','Disconnect power and discharge the old capacitor before handling'],
 'caution'),
('start_capacitor', 'Motor-start capacitor',
 '{"capacitance_uf":{"type":"string","required":true},"voltage_vac":{"type":"number","required":true},"terminals":{"type":"string"}}',
 array['Capacitance range (µF) is identical','Voltage rating is equal or higher','Terminal type matches','Disconnect power and discharge the old capacitor before handling'],
 'caution'),
('fan_capacitor', 'Ceiling fan capacitor',
 '{"capacitance_uf":{"type":"number","required":true},"voltage_vac":{"type":"number","required":true},"wires":{"type":"number"}}',
 array['Capacitance (µF) is identical','Voltage rating is equal or higher','Number of wires matches','Switch off at the wall before opening the canopy'],
 'caution'),
('drain_pump', 'Drain pump',
 '{"voltage_v":{"type":"number","required":true},"power_w":{"type":"number","required":true},"connector":{"type":"string"}}',
 array['Voltage and wattage match','Mounting points line up','Hose connections are the same size','Connector shape matches'],
 'caution'),
('inlet_valve', 'Water inlet valve',
 '{"outlets":{"type":"number","required":true},"coil_voltage_v":{"type":"number","required":true},"inlet_thread":{"type":"string"}}',
 array['Number of outlets matches','Coil voltage matches','Inlet thread size matches'],
 'caution'),
('door_gasket', 'Door gasket',
 '{"width_mm":{"type":"number"},"height_mm":{"type":"number"},"fixing":{"type":"string"}}',
 array['Exact model or OEM part number','Width × height match','Fixing type (push-in or screw-on) matches'],
 'diy'),
('drive_belt', 'Drive belt',
 '{"belt_code":{"type":"string","required":true}}',
 array['Belt code printed on the old belt matches exactly','Unplug the machine before removing the back panel'],
 'caution'),
('defrost_thermostat', 'Defrost thermostat',
 '{"cut_off_c":{"type":"number","required":true},"cut_in_c":{"type":"number"},"voltage_vac":{"type":"number"}}',
 array['Cut-off and cut-in temperatures match','Clip and wire lengths match','Fitted by a technician if the evaporator cover must be removed'],
 'technician'),
('thermal_fuse', 'Thermal fuse',
 '{"cut_off_c":{"type":"number","required":true},"current_a":{"type":"number","required":true}}',
 array['Cut-off temperature is identical, never higher','Current rating is equal or higher','A blown thermal fuse means something overheated: find the cause first'],
 'technician'),
('heating_element', 'Heating element',
 '{"power_w":{"type":"number","required":true},"voltage_v":{"type":"number","required":true},"thread":{"type":"string"}}',
 array['Wattage and voltage match','Flange or thread size matches','Fitted by a qualified technician'],
 'technician'),
('control_board', 'Main control board',
 '{"voltage_v":{"type":"number"}}',
 array['Exact OEM part number only','Software version compatible','Fitted by a qualified technician'],
 'technician'),
('mechanical_seal', 'Pump mechanical seal',
 '{"shaft_mm":{"type":"number","required":true},"type":{"type":"string"}}',
 array['Shaft diameter matches','Seal type matches','Switch off at the breaker before opening the pump'],
 'caution'),
('remote_control', 'Remote control',
 '{"code":{"type":"string"}}',
 array['Model or remote code matches','Universal remotes may not support every function'],
 'diy'),
('filter', 'Filter or cartridge',
 '{"size":{"type":"string"}}',
 array['Exact model or cartridge code','Dimensions match'],
 'diy')
on conflict (id) do nothing;

insert into public.maintenance_templates (category, title, interval_days, instructions) values
('air_conditioner','Clean the air filters',30,'Switch off and unplug. Slide out the filters, rinse with lukewarm water, dry in shade and refit.'),
('air_conditioner','Clear the condensate drain',90,'Check the drain pipe is not blocked or dripping onto electrical points.'),
('air_conditioner','Brush the outdoor unit grille',90,'Brush loose leaves and dust off the outdoor unit grille without opening it.'),
('air_conditioner','Professional service and gas check',180,'Book a technician to clean the coils and check refrigerant pressure.'),
('washing_machine','Clean the drain filter',30,'Unplug, place a tray below the small front flap and unscrew the filter slowly.'),
('washing_machine','Run a drum cleaning cycle',30,'Run the empty machine on the hottest cycle with a drum cleaner.'),
('washing_machine','Wipe the door gasket',14,'Wipe inside the rubber seal and leave the door open after washing.'),
('washing_machine','Check inlet hoses for cracks',180,'Look for bulges, cracks or drips at both ends of the water hoses.'),
('refrigerator','Clean the condenser coils',180,'Unplug, pull the fridge out gently and brush or vacuum the coils.'),
('refrigerator','Check the door gasket',90,'Close the door on a sheet of paper; if it slides out easily, the seal is weak.'),
('refrigerator','Clear the defrost drain hole',90,'Pour a little warm water into the drain hole at the back of the fridge compartment.'),
('refrigerator','Check the stabiliser or voltage guard',180,'Make sure the voltage guard lights normally and its cable is not warm or damaged.'),
('water_pump','Listen for noise and check pressure',30,'Run the pump and listen for grinding or rattling; check the tank fills normally.'),
('water_pump','Clean the foot valve strainer',90,'Switch off at the breaker, lift the suction pipe and clear leaves and sand.'),
('water_pump','Technician check of seal and wiring',180,'Have a technician check the mechanical seal, capacitor and wiring.'),
('ceiling_fan','Clean the blades',60,'Switch off at the wall, wait for it to stop, and wipe each blade.'),
('ceiling_fan','Check for wobble',90,'Run on high and watch for wobble; tighten blade screws if loose.'),
('ceiling_fan','Check speed and capacitor',365,'If the fan is slow on every speed, have an electrician check the capacitor.'),
('water_heater','Check for leaks',30,'Look for drips or damp patches around the tank and pipes.'),
('water_heater','Test the safety valve',180,'Have a technician test the pressure relief valve.'),
('water_heater','Descale the element',365,'In hard-water areas, have the element descaled by a technician.'),
('water_heater','Press the RCCB test button',90,'Press the test button on the RCCB; it should trip. Switch it back on.'),
('rice_cooker','Clean the inner lid and steam vent',14,'Unplug, remove the inner lid and steam cap and wash them.'),
('rice_cooker','Check the cable and plug',180,'Look for cracks, burn marks or a loose plug. Stop using it if damaged.'),
('microwave','Clean the inside and turntable',14,'Unplug, wipe the cavity and wash the turntable and roller ring.'),
('microwave','Check the door seal and hinges',180,'Check the door closes firmly and the seal is clean and undamaged. Do not open the casing.'),
('television','Dust the vents',90,'Switch off and unplug, then gently brush dust from the back vents.'),
('television','Check the surge protector',365,'Make sure the surge protector or voltage guard is working and not warm.'),
('water_filter','Replace the sediment cartridge',90,'Close the inlet valve, replace the cartridge and check for leaks.'),
('water_filter','Replace the carbon cartridge',180,'Follow the manual to replace the carbon cartridge.'),
('water_filter','Service the RO membrane',730,'Have the membrane checked or replaced by a technician.'),
('gas_cooker','Clean the burners',30,'With the gas off and burners cool, wash the burner caps and dry them fully.'),
('gas_cooker','Check the hose and regulator',90,'Brush soapy water on the hose joints with the gas on; bubbles mean a leak. Never use a flame.'),
('gas_cooker','Replace the gas hose',730,'Have the gas hose and regulator replaced before the expiry date printed on them.'),
('iron','Descale the steam iron',60,'Use the self-clean function or white vinegar as the manual allows.'),
('blender','Check the blade seal and jar',90,'Look for cracks in the jar and leaks around the blade base.'),
('generator','Run under load for 15 minutes',30,'Start the generator outside and run it with a small load.'),
('generator','Change oil and air filter',180,'Change oil and clean the air filter as the manual says.'),
('solar_inverter','Check battery terminals and vents',90,'Look for corrosion on battery terminals and dust on the inverter vents. Do not open the casing.'),
('solar_inverter','Clean the solar panels',90,'Rinse panels with water early in the morning from the ground, never on the roof without a harness.');

-- Simple abuse limit: at most 5 part requests per user per day (guide 7 checklist)
create function public.limit_part_requests() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.part_requests
      where user_id = new.user_id and created_at > now() - interval '1 day') >= 5 then
    raise exception 'You can post up to 5 part requests a day.' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger part_requests_limit before insert on public.part_requests
  for each row execute function public.limit_part_requests();

-- Catalogue submissions: at most 10 pending items per user per day
create function public.limit_submissions() returns trigger
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if new.submitted_by is null or public.is_admin() then return new; end if;
  execute format('select count(*) from public.%I where submitted_by = $1 and status = ''pending''', tg_table_name)
    into n using new.submitted_by;
  if n >= 10 then
    raise exception 'You have 10 submissions waiting for review. Please wait until they are checked.' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger appliance_models_limit before insert on public.appliance_models
  for each row execute function public.limit_submissions();
create trigger components_limit before insert on public.components
  for each row execute function public.limit_submissions();
create trigger part_compatibility_limit before insert on public.part_compatibility
  for each row execute function public.limit_submissions();
