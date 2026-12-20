/*
 *  Copyright 2015-2027 The WepSIM team (see docs/WEPSIM-TEAM.md)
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


        import { ws_uielto,
                 register_uielto }                  from "./wepsim_uielto.js";
        import { upgrade_cfg }                      from "../sim_core/sim_cfg.js";
        import { simcore_init,
                 simcore_welcome }                  from "../sim_core/sim_api_core.js";
        import { wepsim_init_ui,
                 wepsim_init_default,
                 wepsim_general_exception_handler } from "./wepsim_web_simulator.js";
        import { wepsim_example_reset }             from "../wepsim_core/wepsim_example.js";


        /*
         *  Simulation main
         */

        export class ws_web_main extends ws_uielto
        {
              // constructor
	      constructor ()
	      {
		   // parent
		   super();

                   // (1/2) to "fire a ready event"-like when rendered...
                   this.ready = new Promise(resolve => {
                                         this._resolveReady = resolve;
                                    });
	      }

	      signal_ready ()
	      {
		   // (2/2) resolv isReady and signal isReady (if wait for it before)
		   this._resolveReady(this) ;

		   var cevopt = {
				   bubbles:  true,
				   composed: true
				} ;

		   this.dispatchEvent(new CustomEvent('ws-ready', cevopt)) ;
	      }

              // render
	      render ( event_name )
	      {
                    // initialize render elements...
	            super.render() ;

                    // render current element
		    this.render_skel() ;
		    this.render_populate(event_name) ;
	      }

	      render_skel ( )
	      {
                   // make HTML code
                   var o1 = '<h2>ws-web-main:<br>' +
                            '<li>Valid values for the "layout" attribute are: classic or compact</li>' +
                            '</h2>' ;

                   // load HTML
                   this.innerHTML = o1 ;
	      }

	      render_populate ( event_name )
	      {
                   // get layout value
                   var ly = 'classic' ;
                   if (this.layout != null) {
                       ly = this.layout.trim() ;
                   }

                   // make HTML code
                   var o1 = '' ;

                   if ('classic' == ly) {
                        o1 += '<ws-topbar></ws-topbar>' +
                              '<ws-recordbar></ws-recordbar>' +
                              '<ws-screen-classic></ws-screen-classic>' ;
                   }
                   if ('compact' == ly) {
                        o1 += '<ws-topbar></ws-topbar>' +
                              '<ws-recordbar></ws-recordbar>' +
                              '<ws-screen-compact></ws-screen-compact>' ;
                   }

                   // load HTML
                   this.innerHTML = o1 ;

                   // (if empty HTML then return)
		   if ('' == o1) {
	               this.render_skel() ;
                       return ;
		   }

                   // initialization only on "connectedCallback"
		   if ("connectedCallback" != event_name) {
                       return ;
		   }

	           // basic initialization of wepsim first time...
	           simcore_init(true) ;
	           simcore_welcome() ;
	           upgrade_cfg() ;

	           // ...and full initialization after jquery-ready
	           $(document).ready( async () => {
					       try
					       {
						   wepsim_init_ui() ;
						   wepsim_example_reset() ;
						   await wepsim_init_default() ;
	                                           this.signal_ready() ;
					       }
					       catch(err)
					       {
						   wepsim_general_exception_handler(err) ;
					       }
				    }) ;
	      }
        }

        register_uielto('ws-web-main', ws_web_main) ;

