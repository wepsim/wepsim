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
                 register_uielto }  from "./wepsim_uielto.js";
        import { ws_info }          from "../sim_core/sim_adt_core.js";


        /*
         *  About
         */

        export class ws_about extends ws_uielto
        {
              // constructor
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
                    // build HTML
                    var o1  = "<form>" +
			      "" +
			      "	<div class='form-group mb-1'>" +
			      "	   <label for='about_license' class='text-secondary'>License:</label>" +
			      "	   <span class='text-primary'" +
			      "                 onclick='ws.wepsim_help_set('relative', 'about#');" +
			      "		                 ws.wsweb_dialog_close('about');" +
			      "			         return false;'>GNU Lesser General Public 3</span>" +
			      "	</div>" +
			      "" +
			      "	<div class='form-group'>" +
			      "	   <label for='about_team' class='text-secondary'>WepSIM Team:</label>" +
			      "	   <div id='about_" + this.name_str + "' " +
                              "         style='overflow:auto; -webkit-overflow-scrolling:touch;' >"+
			      "	     <ul>" +
                              "      <li>Felix Garcia Carballeira</li>" +
                              "      <li>Javier Prieto Cepeda</li>" +
                              "      <li>Saul Alonso Monsalve</li>" +
                              "      <li>Juan Banga Pardo</li>" +
                              "      <li>Alejandro Calderon Mateos</li>" +
                              "      <li>Álvaro Guerrero Espinosa</li>" +
                              "      <li>Dario Muñoz Muñoz</li>" +
			      "	     </ul>" +
			      "	   </div>" +
			      "	</div>" +
			      "" +
			      '    <div class="mx-auto mt-3 bg-white rounded">' +
			      '       <div class="row mx-auto">' +
			      '          <span class="col me-auto" style="max-height:8vh">' +
                              '<img alt="ARCOS group logo" ' +
                              '     src="images/arcos.svg" class="img-fluid rounded   m-0 p-1 h-100" /></span>' +
			      '          <span class="col me-auto" style="max-height:8vh">' +
                              '<img alt="Computer Science and Engineering Departament logo" ' +
                              '     src="images/dptoinf.png" class="img-fluid rounded m-0 p-0 h-100" /></span>' +
			      '       </div>' +
			      '    </div>' +
			      "" +
			      "</form>" ;

		    this.innerHTML = o1 ;
	      }

	      render_populate ( )
	      {
                    // check if exists any team member...
                    if ( (typeof ws_info === "undefined") || (typeof ws_info.wepsim_team === "undefined") )
                    {
                          return ;
                    }

		    // html holder
		    var o1 = '<div id="team_' + this.name_str + '" ' +
                             '     class="card-desk row mx-auto">' +
			     '<div v-for="member in team" class="card bg-tertiary text-center col p-0">' +
			     '  <img class="card-img-top img-fluid shadow no-dark-mode collapse show collapse8" ' +
                             '       v-bind:id="member.c_id"' +
                             '       v-bind:src="member.i_src" v-bind:alt="member.i_alt" />' +
			     '  <div class="card-body pt-2 pb-1 px-0">' +
                             '       <a class="btn p-0 text-primary d-md-none text-vertical-lr "' +
                             '          data-bs-toggle="collapse" href=".collapse8"' +
                             '          v-bind:id="member.a_id">{{ member.i_alt }}</a>' +
                             '       <a class="btn p-0 text-primary d-none d-md-block"' +
                             '          data-bs-toggle="collapse" href=".collapse8"' +
                             '          v-bind:id="member.a_id">{{ member.i_alt }}</a>' +
                             '  </div>' +
			     '  <div class="card-footer p-0 collapse collapse7 show bg-secundary text-start">' +
			     '	  <div class="list-group list-group-flush">' +
		             '<component v-for="social in member.socials" ' +
                             '           :is="social.href?\'a\':\'span\'" v-bind:href="social.href || \'\'" ' +
                             '           target="_blank" ' +
                             '           class="list-group-item p-2 mx-auto w-100">' +
                             '<em   v-bind:class="social.faclass"></em>' +
                             '<span class="m-1 d-none d-sm-inline">{{ social.name }}</span>' +
                             '</component>' +
                             '    </div>' +
                             '  </div>' +
			     '</div>' +
			     '</div>' ;

		    $('#about_' + this.name_str).html(o1) ;

		    this.vueobj = new Vue({
					     el: '#team_' + this.name_str,
					     data: { team: ws_info.wepsim_team }
					  }) ;
	      }
        }

        register_uielto('ws-about', ws_about) ;

