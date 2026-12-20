/*
 *  Copyright 2015-2026 The WepSIM team (see docs/WEPSIM-TEAM.md)
 *
 *  This file is part of WepSIM.
 *
 *  WepSIM is free software: you can redistribute it and/or modify
 *  it under the terms of the GNU Lesser General Public License as published by
 *  the Free Software Foundation, either version 3 of the License, or
 *  (at your option) any later version.
 *
 *  WepSIM is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *  GNU Lesser General Public License for more details.
 *
 *  You should have received a copy of the GNU Lesser General Public License
 *  along with WepSIM.  If not, see <http://www.gnu.org/licenses/>.
 *
 */


        import { get_var, set_var }                 from "../sim_core/sim_core_values.js";
        import { cache_memory_init,
                 cache_memory_init_eltofromcfg,
                 cache_memory_init_eltonextcache }  from "../sim_core/sim_adt_cachememory.js";
        import { simhw_active,
                 simhw_internalState,
                 simhw_internalState_reset }        from "../sim_hw/sim_hw_index.js";

        import { ws_uielto,
                 register_uielto }                  from "./wepsim_uielto.js";


        /*
         * Cache memory (configuration)
         */

        export class ws_cache_config extends ws_uielto
        {
	      constructor ()
	      {
		    // parent
		    super();
	      }

              // render
              render ( event_name )
              {
                    // initialize render elements...
                    super.render() ;

                    // render current element
		    this.render_skel() ;
		    this.render_populate() ;
              }

	      render_skel ( )
	      {
                    var div_id    = 'config_CACHE_sel' ;
                    var style_dim = "height:58vh; width:inherit; " ;
                    var style_ovf = "overflow:auto; -webkit-overflow-scrolling:touch; " ;

                    // default content
                    this.innerHTML = '<div id="'    + div_id    + '" ' +
                                     '     style="' + style_dim + style_ovf + '">' +
                                     '</div>' ;
              }

	      render_populate ( )
	      {
                    var div_hash = '#config_CACHE_sel' ;

		    // if no active hardware -> empty
		    if (simhw_active() === null) {
                        $(div_hash).html('') ;
			return ;
		    }

                    // default content
                    var curr_cfg = simhw_internalState('CM_cfg') ;
                    if (typeof curr_cfg == "undefined") {
                        $(div_hash).html('') ;
                        return ;
                    }

		    // html holder
                    var o1 = wepsim_show_cache_memory_cfg(div_hash, curr_cfg) ;
                    $(div_hash).html(o1) ;
	      }
        }

        register_uielto('ws-cache-config', ws_cache_config) ;


        /*
         *  Cache config UI
         */

        export function wepsim_show_cm_level_cfg_bits ( memory_cfg, index )
        {
           var memory_cfg_i  = memory_cfg[index] ;
           var this_name_str = '' ;

	   var o = "" +
	           "<div class='row'>" +
		   "<div class='col m-2'>" +
	            "<table class='table table-hover table-sm'>" +
	 	    "<tbody>" +
	 	    "<tr>" +
		    "    <td align='center' valign='middle' " +
		    "        class='border border-0 border-tertiary pe-3'>" +
                    "    <span class='fw-bold text-primar'>Index</span> (1): <br># bits to select <br>one cache line" +
		    "    </td>" +
		    "" +
		    "    <td align='center' " +
		    "        style='vertical-align: middle;' " +
                    "        class='border border-2 border-tertiary'>" +
		    "        line / via" +
		    "        <div class='w-100 mx-auto border'></div>" +
		    "        ..." +
		    "        <div class='w-100 mx-auto border'></div>" +
		    "        line / via" +
		    "    </td>" +
		    "" +
		    "    <td class='border border-0 border-tertiary'>&nbsp;</td>" +
		    "" +
		    "    <td align='center' " +
		    "        style='vertical-align: middle;' " +
                    "        class='border border-2 border-tertiary'>" +
		    "        Tag" +
		    "        <div class='w-100 mx-auto border'></div>" +
		    "        ..." +
		    "        <div class='w-100 mx-auto border'></div>" +
		    "        Tag" +
		    "    </td>" +
                    "</tr>" +
		    "<tr>" +
		    "    <td align='center' class='border border-0 border-tertiary'>&nbsp;</td>" +
		    "" +
		    "    <td align='center' class='border border-0 border-tertiary pt-3'>" +
                    "    <span class='fw-bold text-primar'>Offset</span> (2): <br># bits to select one byte inside line" +
		    "    </td>" +
                    "</tr>" +
                    "</tbody>" +
                    "</table>" +
		   "</div>" +
		   "</div>" +

	           "  <div class='row'>" +
                   "    <label for='line_size_" + index + "_" + this_name_str + "' " +
                   "           class='col-xs-12 col-md-4 col-form-label' " +
                   "    ><span data-langkey='# bits to identify line'>#bits for Index (1)</span></label>" +
                   "    <div class='col-xs-12 col-md-8'>" +
		   "    <input class='w-auto' type='number' " +
		   "           value='" + get_var(memory_cfg_i.cfg.via_size) + "' " +
		   "           onchange='ws.wepsim_cm_update_cfg(" + index + ", \"via_size\", parseInt(this.value));' " +
		   "           min='0' max='32'>" +
                   "    </div>" +
                   "  </div>" +

	           "  <div class='row mb-3'>" +
                   "    <label for='off_size_" + index + "_" + this_name_str + "' " +
                   "           class='col-xs-12 col-md-4 col-form-label' " +
                   "    ><span data-langkey='# bits to select byte inside line'>#bits for Offset (2)</span></label>" +
                   "    <div class='col-xs-12 col-md-8'>" +
		   "    <input class='w-auto' type='number' " +
		   "           value='" + get_var(memory_cfg_i.cfg.off_size) + "' " +
		   "           onchange='ws.wepsim_cm_update_cfg(" + index + ", \"off_size\", parseInt(this.value));' " +
		   "           min='0' max='32'>" +
                   "    </div>" +
                   "  </div>" ;

	    return o ;
        }

        export function wepsim_show_cm_level_cfg_splitunify ( memory_cfg, index )
        {
           var this_name_str = '' ;
           var options = [
		           { value: "unified", description: "Unified"             },
		           { value: "split_i", description: "Split (instruction)" },
		           { value: "split_d", description: "Split (data)"        }
	                 ] ;

	   var o = "  <div class='row mb-3'>" +
                   "    <label for='su_pol_" + index + "_" + this_name_str + "' " +
                   "           class='col-xs-12 col-md-4 col-form-label' " +
                   "    ><span data-langkey='Split/unified'>Split/unified</span></label>" +
                   "    <div class='col-xs-12 col-md-8'>" +
		   "    <select class='form-select form-control' " +
		   "            id='su_pol_" + index + "_" + this_name_str + "' " +
		   "            onchange='ws.wepsim_cm_update_cfg(" + index + ", \"su_pol\", this.value);'" +
		   "            aria-label='Replace policy'>" ;

           var cfg_splitunify = get_var(memory_cfg[index].cfg.su_pol) ;
           for (var i=0; i<options.length; i++)
           {
              if (options[i].value != cfg_splitunify)
	           o += "      <option value='" + options[i].value + "'         >" + options[i].description + "</option>" ;
              else o += "      <option value='" + options[i].value + "' selected>" + options[i].description + "</option>" ;

           }

	      o += "    </select>" +
                   "    </div>" +
                   "  </div>" ;

	    return o ;
        }

        export function wepsim_show_cm_level_cfg_replacepol ( memory_cfg, index )
        {
           var this_name_str = '' ;
           var options = [
		           { value: "lfu",   description: "LFU"  },
		           { value: "fifo",  description: "FIFO" }
	                 ] ;

	   var o = "  <div class='row mb-3'>" +
                   "    <label for='replace_pol_" + index + "_" + this_name_str + "' " +
                   "           class='col-xs-12 col-md-4 col-form-label' " +
                   "    ><span data-langkey='Replace policy'>Replace policy</span></label>" +
                   "    <div class='col-xs-12 col-md-8'>" +
		   "    <select class='form-select' " +
		   "            id='replace_pol_" + index + "_" + this_name_str + "' " +
		   "            onchange='ws.wepsim_cm_update_cfg(" + index + ", \"replace_pol\", this.value);'" +
		   "            aria-label='Replace policy'>" ;

           var cfg_replacepol = get_var(memory_cfg[index].cfg.replace_pol) ;
           for (var i=0; i<options.length; i++)
           {
              if (options[i].value != cfg_replacepol)
	           o += "      <option value='" + options[i].value + "'         >" + options[i].description + "</option>" ;
              else o += "      <option value='" + options[i].value + "' selected>" + options[i].description + "</option>" ;

           }

	      o += "    </select>" +
                   "    </div>" +
                   "  </div>" ;

	    return o ;
        }

        export function wepsim_show_cm_level_cfg_placepol ( memory_cfg, index )
        {
           var this_name_str = '' ;

	   var o = "  <div class='row mb-3 align-items-center'>" +
                   "    <label for='replace_cpp_" + index + "_" + this_name_str + "' " +
                   "           class='col-xs-12 col-md-4 col-form-label'" +
                   "    ><span data-langkey='Cache placement policy'>Placement policy</span></label>" +
                   "    <div class='col-xs-12 col-md-8'>" +
		   "    <select class='form-select' " +
		   "            id='replace_cpp_" + index + "_" + this_name_str + "' " +
		   "            onchange='ws.wepsim_cm_update_placement(" + index + ", this.value);" +
                   "                      if (this.value == \"sa\") ws.wepsim_cm_update_cfg(" + index + ", \"set_size\", parseInt(1));'" +
		   "            aria-label='Cache placement policy'>" +
		   "      <option value='' disabled selected>-- please select an option --</option>" +
		   "      <option value='fa'         >Fully associative</option>" +
		   "      <option value='sa'         >Set-associative</option>" +
		   "      <option value='dm'         >Direct-mapped</option>" +
		   "    </select>" +
		   "    " +
                   "<div class='accordion-group'>" +
                   "    <div class='collapse show' id='cpp_fa_" + index + "'>" +
	           "      <table class='table table-hover table-sm table-bordered m-0'>" +
		   "      <tbody>" +
		   "      <tr>" +
		   "          <td align='center' class='border border-dark' style='width:65%;'>Tag</td>" +
		   "          <td align='center' class='border border-dark' style='width:35%;'>Offset (2)</td>" +
		   "      </tr>" +
		   "      </tbody>" +
		   "      </table>" +
                   "    </div>" +
                   "    <div class='collapse' id='cpp_sa_" + index + "'>" +
	           "      <table class='table table-hover table-sm table-bordered m-0'>" +
		   "      <tbody>" +
		   "      <tr>" +
		   "          <td align='center' class='border border-dark' style='width:42%;'>Tag</td>" +
		   "          <td align='center' class='border border-dark' style='width:28%; background-color:lightgray;'><strong>Set</strong></td>" +
		   "          <td align='center' class='border border-dark' style='width:30%;'>Offset (2)</td>" +
		   "      </tr>" +
		   "      </tbody>" +
		   "      </table>" +
		   "      <div class='text-center'>" +
                   "          <input type='range' class='form-range pt-3 w-100' min='0' max='5' id='cmcfg_range' " +
                   "                 onchange='ws.wepsim_cm_update_cfg(" + index + ", \"set_size\", parseInt(this.value)); var e = document.getElementById(\"rng_cmcfg\"); e.textContent = this.value;'>" +
		   "          <br>" +
                   "          <label for='cmcfg_range' class='form-label my-0 pt-1 pb-0'><span class='fw-bold text-primary' id='rng_cmcfg'>1</span> bits for set in cache <br>(0: full-assoc., max:direct)</label>" +
		   "      </div>" +
                   "    </div>" +
                   "    <div class='collapse' id='cpp_dm_" + index + "'>" +
	           "      <table class='table table-hover table-sm table-bordered m-0'>" +
		   "      <tbody>" +
		   "      <tr>" +
		   "          <td align='center' class='border border-dark' style='width:40%;'>Tag</td>" +
		   "          <td align='center' class='border border-dark' style='width:30%;'>Index (1)</td>" +
		   "          <td align='center' class='border border-dark' style='width:30%;'>Offset (2)</td>" +
		   "      </tr>" +
		   "      </tbody>" +
		   "      </table>" +
                   "    </div>" +
                   "</div>" +
                   "    " +
                   "    </div>" +
                   "  </div>" ;

	    return o ;
        }

        export function wepsim_show_cm_level_cfg_nextcm ( memory_cfg, index )
        {
           var this_name_str = '' ;

	   var o = "<div class='row mb-3'>" +
                   "  <label for='su_pol_" + index + "_" + this_name_str + "' " +
                   "         class='col-xs-12 col-md-4 col-form-label' " +
                   "  ><span data-langkey='Next Cache'>Next Cache</span></label>" +
                   "  <div class='col-xs-12 col-md-8'>" +
		   "  <select class='form-select form-control' " +
		   "          id='su_next_" + index + "_" + this_name_str + "' " +
		   "          onchange='ws.wepsim_cm_update_cfg(" + index + ", \"next_cache\", this.value); ws.wepsim_show_cache_memory_config();'" +
		   "          aria-label='Next Cache'>" ;

              o += "<option value='-1'>None</option>" ;
              for (var i=0; i<memory_cfg.length; i++)
              {
		   // skip myself
		   if (i == index) { continue ; }
		   // skip lower levels pointing to other
		   if (
			 (get_var(memory_cfg[i].cfg.level) < get_var(memory_cfg[index].cfg.level))
			   &&
			 (get_var(memory_cfg[i].cfg.next_cache) != -1)
		   ) { continue ; }

                   if (i != get_var(memory_cfg[index].cfg.next_cache))
                        o += "<option value='"+i+"'         >"+(i+1)+"</option>" ;
                   else o += "<option value='"+i+"' selected>"+(i+1)+"</option>" ;
              }

	      o += "  </select>" +
                   "  </div>" +
                   "</div>" ;

	   return o ;
        }

        export function wepsim_show_cm_level_cfg ( div_hash, memory_cfg, index )
        {
	     var o = '' ;

	     o += "<div class='card container border mb-3'>" +
		  "" +
                  "<div class='card-header row mb-1'>" +
		  "<div class='col-auto px-2 py-0'>" +
		  "<h5>Cache-" + (index+1) + "</h5>" +
		  "</div>" +
		  "<div class='col-auto px-2 py-0'>" +
		  "<span class='btn btn-sm btn-warning text-white py-0' " +
                  "      onclick='ws.wepsim_cm_rm_cachelevel(\""+div_hash+"\","+index+");'>Remove</span>" +
		  "</div>" +
		  "</div>" +
		  "" +
                  wepsim_show_cm_level_cfg_bits      (memory_cfg, index) +
                  wepsim_show_cm_level_cfg_placepol  (memory_cfg, index) +
                  wepsim_show_cm_level_cfg_replacepol(memory_cfg, index) +
                  wepsim_show_cm_level_cfg_splitunify(memory_cfg, index) +
                  wepsim_show_cm_level_cfg_nextcm    (memory_cfg, index) +
		  "</div>" ;

	    return o ;
        }

        export function wepsim_show_cache_memory_cfg ( div_hash, memory_cfg )
        {
	    var o = '' ;
	    var i = 0 ;

	      // header
              o += "<div class='container text-center mb-2 mb-3'>" +
	  	   "<div class='row align-items-start'>" +
	  	   "<span class='col h5 ps-1'>" +
		   "  <span data-langkey='Processor'>Processor</span></span>" +
		   "<span class='col border border-secondary border-2 opacity-75 align-middle mt-3'></span>" +
		   "<span class='col h5 ps-1'>" +
		   "  <span data-langkey='Cache'>Cache</span>" +
		   "  <span class='btn btn-sm btn-success text-white py-0' " +
                   "        onclick='ws.wepsim_cm_add_cachelevel(\""+div_hash+"\","+memory_cfg.length+");'>Add new</span>" +
		   "</span>" +
		   "<span class='col border border-secondary border-2 opacity-75 align-middle mt-3'></span>" +
		   "<span class='col h5 ps-1'>" +
		   "  <span data-langkey='Memory'>Memory</span></span>" +
		   "</div>" +
		   "</div>" ;

	      // cards
              o += "<span class='row mx-auto'>" ;
	      for (i=0; i<memory_cfg.length; i++)
	      {
              o += "<span class='col-auto my-2'>" +
		   wepsim_show_cm_level_cfg(div_hash, memory_cfg, i) +
                   "</span>" ;
	      }
              o += "</span>" ;

	     return o ;
        }

        export function wepsim_cm_add_cachelevel ( div_hash, cache_id )
        {
              var  curr_cm = simhw_internalState('CM') ;
              var curr_cfg = simhw_internalState('CM_cfg') ;

              // check arguments
              if (cache_id < 0) {
                  return ;
              }
              if (typeof curr_cfg == "undefined") {
                  return ;
              }

              // update cm_cfg and cm
              curr_cfg[cache_id] = cache_memory_init(cache_id, 5, 4, 0, "fifo", "unified", 1, -1) ;
	       curr_cm[cache_id] = cache_memory_init_eltofromcfg(curr_cfg[cache_id].cfg) ;
              cache_memory_init_eltonextcache(curr_cm, curr_cfg[cache_id], curr_cm[cache_id]) ;

	      simhw_internalState_reset('CM_cfg', curr_cfg) ;
	      simhw_internalState_reset('CM',     curr_cm) ;

              // show new cache list
              var o1 = wepsim_show_cache_memory_cfg(div_hash, curr_cfg) ;
              $(div_hash).html(o1) ;
        }

        export function wepsim_cm_rm_cachelevel ( div_hash, cache_id )
        {
              var  curr_cm = simhw_internalState('CM') ;
              var curr_cfg = simhw_internalState('CM_cfg') ;

              // check arguments
              if (cache_id < 0) {
                  return ;
              }
              if (typeof curr_cfg == "undefined") {
                  return ;
              }

              // unlink from other cache levels...
	      for (var i=0; i<curr_cfg.length; i++)
	      {
                   if (curr_cfg[i].cfg.next_cache == cache_id)
		   {
                        curr_cm[i].cfg.next_cache = null ;
                       curr_cfg[i].cfg.next_cache = -1 ;
	           }
	      }

              // remove this level...
              curr_cfg.splice(cache_id, 1) ;
               curr_cm.splice(cache_id, 1) ;

	      simhw_internalState_reset('CM_cfg', curr_cfg) ;
	      simhw_internalState_reset('CM',     curr_cm) ;

              // show new cache list
              var o1 = wepsim_show_cache_memory_cfg(div_hash, curr_cfg) ;
              $(div_hash).html(o1) ;
        }

        export function wepsim_cm_update_cfg ( index, field, value )
        {
              var curr_cm  = simhw_internalState('CM') ;
              var curr_cfg = simhw_internalState('CM_cfg') ;
              var actual_next = -1 ;

              if (0 == curr_cfg.length) {
                  return ;
              }

              if ('via_size' == field) {
                  document.getElementById("cmcfg_range").max = value ;
              }

              if ('next_cache' == field) {
		   actual_next = get_var(curr_cfg[index].cfg.next_cache) ;
		   value = parseInt(value) ;
              }

              set_var(curr_cfg[index].cfg[field], value) ;

              curr_cm[index] = cache_memory_init_eltofromcfg(curr_cfg[index].cfg) ;
              cache_memory_init_eltonextcache(curr_cm, curr_cfg[index], curr_cm[index]) ;

              if ('next_cache' == field)
	      {
		   if (actual_next != -1) {
		       set_var(curr_cfg[actual_next].cfg.level, 1) ; // TODO: if (...link_counter == 0)
		   }
		   if (value != -1) {
		       set_var(curr_cfg[value].cfg.level, get_var(curr_cfg[index].cfg.level) + 1) ;
		   }
              }

              simhw_internalState_reset('CM_cfg', curr_cfg) ;
              simhw_internalState_reset('CM',     curr_cm) ;
        }

        export function wepsim_cm_update_placement ( index, value )
        {
              $("#cpp_fa_" + index).hide();
              $("#cpp_sa_" + index).hide();
              $("#cpp_dm_" + index).hide();

	      // Fully associative
              if ('fa' == value)
              {
                  wepsim_cm_update_cfg(index, "set_size", 0) ;
                  $("#cpp_fa_" + index).show();
              }

	      // Set-associative
         else if ('sa' == value)
              {
                  var curr_cfg = simhw_internalState('CM_cfg') ;
                  var curr_sz = (typeof curr_cfg !== "undefined") && (curr_cfg?.[index] !== undefined) ? parseInt(get_var(curr_cfg[index].cfg.set_size)) : 0;

                  wepsim_cm_update_cfg(index, "set_size", curr_sz) ;
                  $("#cpp_sa_" + index).show();
              }

	      // Direct-mapped
	 else if ('dm' == value)
              {
                  var curr_cfg = simhw_internalState('CM_cfg') ;
                  var curr_sz = (typeof curr_cfg !== "undefined") && (curr_cfg?.[index] !== undefined) ? parseInt(get_var(curr_cfg[index].cfg.via_size)) : 0;

                  wepsim_cm_update_cfg(index, "set_size", curr_sz) ;
                  $("#cpp_dm_" + index).show();
              }
        }


        /*
         *  Cache Memory Configuration API
         */

        export function wepsim_show_cache_memory_config ( )
        {
              var o1       = '' ;
              var div_hash = '#config_CACHE_sel' ;

              // default content
              var curr_cfg = simhw_internalState('CM_cfg') ;
              if (typeof curr_cfg != "undefined") {
                  o1 = wepsim_show_cache_memory_cfg(div_hash, curr_cfg) ;
              }

	      // html holder
              $(div_hash).html(o1) ;
        }

