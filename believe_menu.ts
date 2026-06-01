
// Believes Skidded Menu
// Warning: Ugly code. I hate TypeScript.


declare const Il2Cpp: any;
declare const console: any;
declare const XRNode: any;
declare const AnimalCompany: any;
declare const IIl2Cpp: any;

const raw = {
  "il2cpp_init": "diSBvpqCEPZ",
  "il2cpp_init_utf16": "sdEQgFfKKlG",
  "il2cpp_shutdown": "BXEJfoFUQjv",
  "il2cpp_set_config_dir": "YWCxRtpGpvA",
  "il2cpp_set_data_dir": "KchNmAjgLim",
  "il2cpp_set_temp_dir": "WePqxEKMJyv",
  "il2cpp_set_commandline_arguments": "LcZLPfjPaVp",
  "il2cpp_set_commandline_arguments_utf16": "YEnHKsavQKT",
  "il2cpp_set_config_utf16": "DNsFBGNjcar",
  "il2cpp_set_config": "CiftREtePRA",
  "il2cpp_set_memory_callbacks": "qYRIkbLQkwI",
  "il2cpp_memory_pool_set_region_size": "JcOofOjMwoG",
  "il2cpp_memory_pool_get_region_size": "VHedccKUmIC",
  "il2cpp_get_corlib": "imivQxlcCWx",
  "il2cpp_add_internal_call": "oKRvWoslQpC",
  "il2cpp_resolve_icall": "xBjhEJoAZIH",
  "il2cpp_alloc": "ySEFIqZLl_O",
  "il2cpp_free": "ZGQNQrNQQBX",
  "il2cpp_array_class_get": "EJrenGMdOIA",
  "il2cpp_array_length": "pTyYhURRS_B",
  "il2cpp_array_get_byte_length": "rgUz_dNtlYL",
  "il2cpp_array_new": "mjLavYTXGrL",
  "il2cpp_array_new_specific": "VhGlOZTWtZY",
  "il2cpp_array_new_full": "QKcyhcnFzBk",
  "il2cpp_bounded_array_class_get": "Y_NMxAwTTrh",
  "il2cpp_array_element_size": "D_rIikIBqoj",
  "il2cpp_assembly_get_image": "qoMwWMVkSgv",
  "il2cpp_class_for_each": "QZOrmIYNTOH",
  "il2cpp_class_enum_basetype": "tEJMZjgtyjr",
  "il2cpp_class_is_inited": "HLRNwnQBJuq",
  "il2cpp_class_is_generic": "EBQvToaXmwd",
  "il2cpp_class_is_inflated": "OduZrFsXqLn",
  "il2cpp_class_is_assignable_from": "FiuZRjFhMRy",
  "il2cpp_class_is_subclass_of": "UtTchRkPkvY",
  "il2cpp_class_has_parent": "WvkCirdhAUM",
  "il2cpp_class_from_il2cpp_type": "SIKDsODdRV_",
  "il2cpp_class_from_name": "EvuKeiOu_HJ",
  "il2cpp_class_from_system_type": "UOtBAwDqIrX",
  "il2cpp_class_get_element_class": "LbqKXoPmpJM",
  "il2cpp_class_get_events": "QSbfZLkVzwU",
  "il2cpp_class_get_fields": "M_kmaXnJwSK",
  "il2cpp_class_get_nested_types": "TEf_VvzhzmB",
  "il2cpp_class_get_interfaces": "OEUScepyoNu",
  "il2cpp_class_get_properties": "USgBPDZxVDy",
  "il2cpp_class_get_property_from_name": "KXfJpUHaEtM",
  "il2cpp_class_get_field_from_name": "HtomPtiufmv",
  "il2cpp_class_get_methods": "EXoJUGdXOqW",
  "il2cpp_class_get_method_from_name": "CBSUjSaUHiM",
  "il2cpp_class_get_name": "AXCECZxEAJC",
  "il2cpp_type_get_name_chunked": "dBkoAVaPtBD",
  "il2cpp_class_get_namespace": "pLcAhyDpwVx",
  "il2cpp_class_get_parent": "jMitlyhMGsL",
  "il2cpp_class_get_declaring_type": "LzXRzG_CqwA",
  "il2cpp_class_instance_size": "dlKunxVfPHq",
  "il2cpp_class_num_fields": "YWhuDBZKyQA",
  "il2cpp_class_is_valuetype": "PhWugNKdPFn",
  "il2cpp_class_value_size": "wOPAwJlJdqa",
  "il2cpp_class_is_blittable": "YwobbhEfggc",
  "il2cpp_class_get_flags": "igxSVAmPpPW",
  "il2cpp_class_is_abstract": "zPsbxsnzfCK",
  "il2cpp_class_is_interface": "kGnjkkaYpkn",
  "il2cpp_class_array_element_size": "IJqPfqczDFO",
  "il2cpp_class_from_type": "siMq_QIXkzG",
  "il2cpp_class_get_type": "VESlHDPRqWr",
  "il2cpp_class_get_type_token": "fUgOAMVAkMF",
  "il2cpp_class_has_attribute": "bcCuSOPi_cx",
  "il2cpp_class_has_references": "SEudiEqiQyK",
  "il2cpp_class_is_enum": "nQbVNxtVtCS",
  "il2cpp_class_get_image": "tcWiSjsxVcQ",
  "il2cpp_class_get_assemblyname": "RMuRknJyzIs",
  "il2cpp_class_get_rank": "AQCyNoDaHZO",
  "il2cpp_class_get_data_size": "yYrLodcKdUo",
  "il2cpp_class_get_static_field_data": "OitYjfgdTbj"
};

Il2Cpp.$config.exports = {
	il2cpp_init: () => Il2Cpp.module.findExportByName("diSBvpqCEPZ"),
	il2cpp_init_utf16: () => Il2Cpp.module.findExportByName("sdEQgFfKKlG"),
	il2cpp_shutdown: () => Il2Cpp.module.findExportByName("BXEJfoFUQjv"),
	il2cpp_set_config_dir: () => Il2Cpp.module.findExportByName("YWCxRtpGpvA"),
	il2cpp_set_data_dir: () => Il2Cpp.module.findExportByName("KchNmAjgLim"),
	il2cpp_set_temp_dir: () => Il2Cpp.module.findExportByName("WePqxEKMJyv"),
	il2cpp_set_commandline_arguments: () => Il2Cpp.module.findExportByName("LcZLPfjPaVp"),
	il2cpp_set_commandline_arguments_utf16: () => Il2Cpp.module.findExportByName("YEnHKsavQKT"),
	il2cpp_set_config_utf16: () => Il2Cpp.module.findExportByName("DNsFBGNjcar"),
	il2cpp_set_config: () => Il2Cpp.module.findExportByName("CiftREtePRA"),
	il2cpp_set_memory_callbacks: () => Il2Cpp.module.findExportByName("qYRIkbLQkwI"),
	il2cpp_memory_pool_set_region_size: () => Il2Cpp.module.findExportByName("JcOofOjMwoG"),
	il2cpp_memory_pool_get_region_size: () => Il2Cpp.module.findExportByName("VHedccKUmIC"),
	il2cpp_get_corlib: () => Il2Cpp.module.findExportByName("imivQxlcCWx"),
	il2cpp_add_internal_call: () => Il2Cpp.module.findExportByName("oKRvWoslQpC"),
	il2cpp_resolve_icall: () => Il2Cpp.module.findExportByName("xBjhEJoAZIH"),
	il2cpp_alloc: () => Il2Cpp.module.findExportByName("ySEFIqZLl_O"),
	il2cpp_free: () => Il2Cpp.module.findExportByName("ZGQNQrNQQBX"),
	il2cpp_array_class_get: () => Il2Cpp.module.findExportByName("EJrenGMdOIA"),
	il2cpp_array_length: () => Il2Cpp.module.findExportByName("pTyYhURRS_B"),
	il2cpp_array_get_byte_length: () => Il2Cpp.module.findExportByName("rgUz_dNtlYL"),
	il2cpp_array_new: () => Il2Cpp.module.findExportByName("mjLavYTXGrL"),
	il2cpp_array_new_specific: () => Il2Cpp.module.findExportByName("VhGlOZTWtZY"),
	il2cpp_array_new_full: () => Il2Cpp.module.findExportByName("QKcyhcnFzBk"),
	il2cpp_bounded_array_class_get: () => Il2Cpp.module.findExportByName("Y_NMxAwTTrh"),
	il2cpp_array_element_size: () => Il2Cpp.module.findExportByName("D_rIikIBqoj"),
	il2cpp_assembly_get_image: () => Il2Cpp.module.findExportByName("qoMwWMVkSgv"),
	il2cpp_class_for_each: () => Il2Cpp.module.findExportByName("QZOrmIYNTOH"),
	il2cpp_class_enum_basetype: () => Il2Cpp.module.findExportByName("tEJMZjgtyjr"),
	il2cpp_class_is_inited: () => Il2Cpp.module.findExportByName("HLRNwnQBJuq"),
	il2cpp_class_is_generic: () => Il2Cpp.module.findExportByName("EBQvToaXmwd"),
	il2cpp_class_is_inflated: () => Il2Cpp.module.findExportByName("OduZrFsXqLn"),
	il2cpp_class_is_assignable_from: () => Il2Cpp.module.findExportByName("FiuZRjFhMRy"),
	il2cpp_class_is_subclass_of: () => Il2Cpp.module.findExportByName("UtTchRkPkvY"),
	il2cpp_class_has_parent: () => Il2Cpp.module.findExportByName("WvkCirdhAUM"),
	il2cpp_class_from_il2cpp_type: () => Il2Cpp.module.findExportByName("SIKDsODdRV_"),
	il2cpp_class_from_name: () => Il2Cpp.module.findExportByName("EvuKeiOu_HJ"),
	il2cpp_class_from_system_type: () => Il2Cpp.module.findExportByName("UOtBAwDqIrX"),
	il2cpp_class_get_element_class: () => Il2Cpp.module.findExportByName("LbqKXoPmpJM"),
	il2cpp_class_get_events: () => Il2Cpp.module.findExportByName("QSbfZLkVzwU"),
	il2cpp_class_get_fields: () => Il2Cpp.module.findExportByName("M_kmaXnJwSK"),
	il2cpp_class_get_nested_types: () => Il2Cpp.module.findExportByName("TEf_VvzhzmB"),
	il2cpp_class_get_interfaces: () => Il2Cpp.module.findExportByName("OEUScepyoNu"),
	il2cpp_class_get_properties: () => Il2Cpp.module.findExportByName("USgBPDZxVDy"),
	il2cpp_class_get_property_from_name: () => Il2Cpp.module.findExportByName("KXfJpUHaEtM"),
	il2cpp_class_get_field_from_name: () => Il2Cpp.module.findExportByName("HtomPtiufmv"),
	il2cpp_class_get_methods: () => Il2Cpp.module.findExportByName("EXoJUGdXOqW"),
	il2cpp_class_get_method_from_name: () => Il2Cpp.module.findExportByName("CBSUjSaUHiM"),
	il2cpp_class_get_name: () => Il2Cpp.module.findExportByName("AXCECZxEAJC"),
	il2cpp_type_get_name_chunked: () => Il2Cpp.module.findExportByName("dBkoAVaPtBD"),
	il2cpp_class_get_namespace: () => Il2Cpp.module.findExportByName("pLcAhyDpwVx"),
	il2cpp_class_get_parent: () => Il2Cpp.module.findExportByName("jMitlyhMGsL"),
	il2cpp_class_get_declaring_type: () => Il2Cpp.module.findExportByName("LzXRzG_CqwA"),
	il2cpp_class_instance_size: () => Il2Cpp.module.findExportByName("dlKunxVfPHq"),
	il2cpp_class_num_fields: () => Il2Cpp.module.findExportByName("YWhuDBZKyQA"),
	il2cpp_class_is_valuetype: () => Il2Cpp.module.findExportByName("PhWugNKdPFn"),
	il2cpp_class_value_size: () => Il2Cpp.module.findExportByName("wOPAwJlJdqa"),
	il2cpp_class_is_blittable: () => Il2Cpp.module.findExportByName("YwobbhEfggc"),
	il2cpp_class_get_flags: () => Il2Cpp.module.findExportByName("igxSVAmPpPW"),
	il2cpp_class_is_abstract: () => Il2Cpp.module.findExportByName("zPsbxsnzfCK"),
	il2cpp_class_is_interface: () => Il2Cpp.module.findExportByName("kGnjkkaYpkn"),
	il2cpp_class_array_element_size: () => Il2Cpp.module.findExportByName("IJqPfqczDFO"),
	il2cpp_class_from_type: () => Il2Cpp.module.findExportByName("siMq_QIXkzG"),
	il2cpp_class_get_type: () => Il2Cpp.module.findExportByName("VESlHDPRqWr"),
	il2cpp_class_get_type_token: () => Il2Cpp.module.findExportByName("fUgOAMVAkMF"),
	il2cpp_class_has_attribute: () => Il2Cpp.module.findExportByName("bcCuSOPi_cx"),
	il2cpp_class_has_references: () => Il2Cpp.module.findExportByName("SEudiEqiQyK"),
	il2cpp_class_is_enum: () => Il2Cpp.module.findExportByName("nQbVNxtVtCS"),
	il2cpp_class_get_image: () => Il2Cpp.module.findExportByName("tcWiSjsxVcQ"),
	il2cpp_class_get_assemblyname: () => Il2Cpp.module.findExportByName("RMuRknJyzIs"),
	il2cpp_class_get_rank: () => Il2Cpp.module.findExportByName("AQCyNoDaHZO"),
	il2cpp_class_get_data_size: () => Il2Cpp.module.findExportByName("yYrLodcKdUo"),
	il2cpp_class_get_static_field_data: () => Il2Cpp.module.findExportByName("OitYjfgdTbj"),
	il2cpp_stats_dump_to_file: () => Il2Cpp.module.findExportByName("Tp_EZaASB_k"),
	il2cpp_stats_get_value: () => Il2Cpp.module.findExportByName("RhPCVnitseY"),
	il2cpp_domain_get: () => Il2Cpp.module.findExportByName("NdJtlbxgnzV"),
	il2cpp_domain_assembly_open: () => Il2Cpp.module.findExportByName("fxhgCC_PBaE"),
	il2cpp_domain_get_assemblies: () => Il2Cpp.module.findExportByName("SwsmnUDuYWs"),
	il2cpp_raise_exception: () => Il2Cpp.module.findExportByName("sSoVmNJnmod"),
	il2cpp_exception_from_name_msg: () => Il2Cpp.module.findExportByName("ufZLppesNor"),
	il2cpp_get_exception_argument_null: () => Il2Cpp.module.findExportByName("DzKOPBxzOsA"),
	il2cpp_format_exception: () => Il2Cpp.module.findExportByName("A_eWFwzncxf"),
	il2cpp_format_stack_trace: () => Il2Cpp.module.findExportByName("ncOjSgXVXNs"),
	il2cpp_unhandled_exception: () => Il2Cpp.module.findExportByName("fjoYRHCigtw"),
	il2cpp_native_stack_trace: () => Il2Cpp.module.findExportByName("WWXgSo_YXTG"),
	il2cpp_field_get_flags: () => Il2Cpp.module.findExportByName("MIYZlDioOQA"),
	il2cpp_field_get_from_reflection: () => Il2Cpp.module.findExportByName("LZaOUJMBCgr"),
	il2cpp_field_get_name: () => Il2Cpp.module.findExportByName("WENVsJrigiA"),
	il2cpp_field_get_parent: () => Il2Cpp.module.findExportByName("gNmJDTxOBZS"),
	il2cpp_field_get_object: () => Il2Cpp.module.findExportByName("gWIOOvqviFi"),
	il2cpp_field_get_offset: () => Il2Cpp.module.findExportByName("ltKYrwDrfyE"),
	il2cpp_field_get_type: () => Il2Cpp.module.findExportByName("MxYCiyKiEbG"),
	il2cpp_field_get_value: () => Il2Cpp.module.findExportByName("oXfrmoYnmWI"),
	il2cpp_field_get_value_object: () => Il2Cpp.module.findExportByName("hkbXbHQSVBN"),
	il2cpp_field_has_attribute: () => Il2Cpp.module.findExportByName("hZqpOMQeWYE"),
	il2cpp_field_set_value: () => Il2Cpp.module.findExportByName("MbJwoDdpvyv"),
	il2cpp_field_static_get_value: () => Il2Cpp.module.findExportByName("wnFsbUFFdgv"),
	il2cpp_field_static_set_value: () => Il2Cpp.module.findExportByName("dEKMePXnagR"),
	il2cpp_field_set_value_object: () => Il2Cpp.module.findExportByName("chqMpqhvYKv"),
	il2cpp_field_is_literal: () => Il2Cpp.module.findExportByName("eQCwOVZpfMp"),
	il2cpp_gc_collect: () => Il2Cpp.module.findExportByName("EnqAHGJceQF"),
	il2cpp_gc_collect_a_little: () => Il2Cpp.module.findExportByName("uCMjvwdBFZA"),
	il2cpp_gc_start_incremental_collection: () => Il2Cpp.module.findExportByName("yVBrVktJFpF"),
	il2cpp_gc_disable: () => Il2Cpp.module.findExportByName("lRzzSSbDHxo"),
	il2cpp_gc_enable: () => Il2Cpp.module.findExportByName("Y_HZRLGieeS"),
	il2cpp_gc_is_disabled: () => Il2Cpp.module.findExportByName("ukoeXbamtCf"),
	il2cpp_gc_set_mode: () => Il2Cpp.module.findExportByName("KnXVLEDlxnQ"),
	il2cpp_gc_get_max_time_slice_ns: () => Il2Cpp.module.findExportByName("IltdLuwErKH"),
	il2cpp_gc_set_max_time_slice_ns: () => Il2Cpp.module.findExportByName("eBh_pNVdyqh"),
	il2cpp_gc_is_incremental: () => Il2Cpp.module.findExportByName("uhcPKDeklmS"),
	il2cpp_gc_get_used_size: () => Il2Cpp.module.findExportByName("IXCRKSvKPkq"),
	il2cpp_gc_get_heap_size: () => Il2Cpp.module.findExportByName("Ze_pNOAmrog"),
	il2cpp_gc_wbarrier_set_field: () => Il2Cpp.module.findExportByName("bcpTScfKZZx"),
	il2cpp_gc_has_strict_wbarriers: () => Il2Cpp.module.findExportByName("VOoNjtrSuAV"),
	il2cpp_gc_set_external_allocation_tracker: () => Il2Cpp.module.findExportByName("yLMpDpkbGrH"),
	il2cpp_gc_set_external_wbarrier_tracker: () => Il2Cpp.module.findExportByName("NN_xXzFZBFi"),
	il2cpp_gc_foreach_heap: () => Il2Cpp.module.findExportByName("hqhVZqMYiQE"),
	il2cpp_stop_gc_world: () => Il2Cpp.module.findExportByName("ISX_MkcEEEr"),
	il2cpp_start_gc_world: () => Il2Cpp.module.findExportByName("SNTLbUVTzed"),
	il2cpp_gc_alloc_fixed: () => Il2Cpp.module.findExportByName("fHAEhWMSSAj"),
	il2cpp_gc_free_fixed: () => Il2Cpp.module.findExportByName("AmwyAuIqPYQ"),
	il2cpp_gchandle_new: () => Il2Cpp.module.findExportByName("BqYCFCefEEf"),
	il2cpp_gchandle_new_weakref: () => Il2Cpp.module.findExportByName("PdhOsMNaSOH"),
	il2cpp_gchandle_get_target: () => Il2Cpp.module.findExportByName("fAOhEaxOGiz"),
	il2cpp_gchandle_free: () => Il2Cpp.module.findExportByName("OqNeDUhosmc"),
	il2cpp_gchandle_foreach_get_target: () => Il2Cpp.module.findExportByName("rLFUYf_igqx"),
	il2cpp_object_header_size: () => Il2Cpp.module.findExportByName("okMYWCYCMHk"),
	il2cpp_array_object_header_size: () => Il2Cpp.module.findExportByName("uksSuLRnCOp"),
	il2cpp_offset_of_array_length_in_array_object_header: () => Il2Cpp.module.findExportByName("tVpWLVNtQFQ"),
	il2cpp_offset_of_array_bounds_in_array_object_header: () => Il2Cpp.module.findExportByName("cbgMORQpdlm"),
	il2cpp_allocation_granularity: () => Il2Cpp.module.findExportByName("zHcgiUtSgZV"),
	il2cpp_unity_liveness_allocate_struct: () => Il2Cpp.module.findExportByName("kPowXBmgXIo"),
	il2cpp_unity_liveness_calculation_from_root: () => Il2Cpp.module.findExportByName("uWOTwAUfYMW"),
	il2cpp_unity_liveness_calculation_from_statics: () => Il2Cpp.module.findExportByName("htGbVY_gQoO"),
	il2cpp_unity_liveness_finalize: () => Il2Cpp.module.findExportByName("SrKRJqmSsHc"),
	il2cpp_unity_liveness_free_struct: () => Il2Cpp.module.findExportByName("suneMYmFIcO"),
	il2cpp_method_get_return_type: () => Il2Cpp.module.findExportByName("qalSOXFrOjI"),
	il2cpp_method_get_declaring_type: () => Il2Cpp.module.findExportByName("OlxVBFyJkOg"),
	il2cpp_method_get_name: () => Il2Cpp.module.findExportByName("JTwOhlLzq_z"),
	il2cpp_method_get_from_reflection: () => Il2Cpp.module.findExportByName("Y_cAfpzAsuh"),
	il2cpp_method_get_object: () => Il2Cpp.module.findExportByName("JUNyFiasFjX"),
	il2cpp_method_is_generic: () => Il2Cpp.module.findExportByName("GQLsLtgPG_c"),
	il2cpp_method_is_inflated: () => Il2Cpp.module.findExportByName("H_AESDQlVuQ"),
	il2cpp_method_is_instance: () => Il2Cpp.module.findExportByName("LebQAplLmuU"),
	il2cpp_method_get_param_count: () => Il2Cpp.module.findExportByName("cMnVkXbHobK"),
	il2cpp_method_get_param: () => Il2Cpp.module.findExportByName("oLNNngcbvNZ"),
	il2cpp_method_get_class: () => Il2Cpp.module.findExportByName("MAnPhiRqcFf"),
	il2cpp_method_has_attribute: () => Il2Cpp.module.findExportByName("ICkKCjYkAnz"),
	il2cpp_method_get_flags: () => Il2Cpp.module.findExportByName("xZKgJKPtnty"),
	il2cpp_method_get_token: () => Il2Cpp.module.findExportByName("KVyfwFjDSPm"),
	il2cpp_method_get_param_name: () => Il2Cpp.module.findExportByName("GKLLBZzCeog"),
	il2cpp_property_get_flags: () => Il2Cpp.module.findExportByName("vSDETfQEFMI"),
	il2cpp_property_get_get_method: () => Il2Cpp.module.findExportByName("sgMXraRcWjL"),
	il2cpp_property_get_set_method: () => Il2Cpp.module.findExportByName("YDvszPSQrPA"),
	il2cpp_property_get_name: () => Il2Cpp.module.findExportByName("FlKjIyrXhGh"),
	il2cpp_property_get_parent: () => Il2Cpp.module.findExportByName("OyQDypRiAQO"),
	il2cpp_object_get_class: () => Il2Cpp.module.findExportByName("FcyGavngFtw"),
	il2cpp_object_get_size: () => Il2Cpp.module.findExportByName("dsZlEFghzpq"),
	il2cpp_object_get_virtual_method: () => Il2Cpp.module.findExportByName("BqqownaXxSP"),
	il2cpp_object_new: () => Il2Cpp.module.findExportByName("tjZApPjwjqm"),
	il2cpp_object_unbox: () => Il2Cpp.module.findExportByName("EPAJaCUTlkk"),
	il2cpp_value_box: () => Il2Cpp.module.findExportByName("DyAaebIQwvd"),
	il2cpp_monitor_enter: () => Il2Cpp.module.findExportByName("gMswMplghKl"),
	il2cpp_monitor_try_enter: () => Il2Cpp.module.findExportByName("pgySMhZhDOC"),
	il2cpp_monitor_exit: () => Il2Cpp.module.findExportByName("GhPNSfoqhuY"),
	il2cpp_monitor_pulse: () => Il2Cpp.module.findExportByName("oJPPCzuJMsj"),
	il2cpp_monitor_pulse_all: () => Il2Cpp.module.findExportByName("IaVojaeVwSo"),
	il2cpp_monitor_wait: () => Il2Cpp.module.findExportByName("q_mVNEaOIBr"),
	il2cpp_monitor_try_wait: () => Il2Cpp.module.findExportByName("BE_HVPNbkMf"),
	il2cpp_runtime_invoke: () => Il2Cpp.module.findExportByName("JCylXSCskYq"),
	il2cpp_runtime_invoke_convert_args: () => Il2Cpp.module.findExportByName("fSiKvzpEMGx"),
	il2cpp_runtime_class_init: () => Il2Cpp.module.findExportByName("bWkDnubAZEh"),
	il2cpp_runtime_object_init: () => Il2Cpp.module.findExportByName("ABdgVryIYGP"),
	il2cpp_runtime_object_init_exception: () => Il2Cpp.module.findExportByName("RUJNlZTWILq"),
	il2cpp_runtime_unhandled_exception_policy_set: () => Il2Cpp.module.findExportByName("QFtXYB_JBSz"),
	il2cpp_string_length: () => Il2Cpp.module.findExportByName("DqefQGegfJU"),
	il2cpp_string_chars: () => Il2Cpp.module.findExportByName("YTghcZmpIsu"),
	il2cpp_string_new: () => Il2Cpp.module.findExportByName("UsTniCZFQeW"),
	il2cpp_string_new_len: () => Il2Cpp.module.findExportByName("JzdHpDtYlNO"),
	il2cpp_string_new_utf16: () => Il2Cpp.module.findExportByName("ulCYHXzHbCm"),
	il2cpp_string_new_wrapper: () => Il2Cpp.module.findExportByName("FYShFbwTQZJ"),
	il2cpp_string_intern: () => Il2Cpp.module.findExportByName("gromELKVRnC"),
	il2cpp_string_is_interned: () => Il2Cpp.module.findExportByName("dlHTAvAAIFm"),
	il2cpp_thread_current: () => Il2Cpp.module.findExportByName("tGpHoIMtRPY"),
	il2cpp_thread_attach: () => Il2Cpp.module.findExportByName("pZDjbKuBWkv"),
	il2cpp_thread_detach: () => Il2Cpp.module.findExportByName("CicqYzFlWxc"),
	il2cpp_is_vm_thread: () => Il2Cpp.module.findExportByName("Aji_gAFiTSj"),
	il2cpp_current_thread_walk_frame_stack: () => Il2Cpp.module.findExportByName("QSIsjMzwiRD"),
	il2cpp_thread_walk_frame_stack: () => Il2Cpp.module.findExportByName("_HXsAiCgtJb"),
	il2cpp_current_thread_get_top_frame: () => Il2Cpp.module.findExportByName("bHrTSqpfuJV"),
	il2cpp_thread_get_top_frame: () => Il2Cpp.module.findExportByName("DmJJQSFjyyd"),
	il2cpp_current_thread_get_frame_at: () => Il2Cpp.module.findExportByName("QcMbUzSKXWp"),
	il2cpp_thread_get_frame_at: () => Il2Cpp.module.findExportByName("KtCgBUAwyWW"),
	il2cpp_current_thread_get_stack_depth: () => Il2Cpp.module.findExportByName("nyFnDZtUuGO"),
	il2cpp_thread_get_stack_depth: () => Il2Cpp.module.findExportByName("RflBzTdKzVi"),
	il2cpp_override_stack_backtrace: () => Il2Cpp.module.findExportByName("TtqQhPRWhdE"),
	il2cpp_type_get_object: () => Il2Cpp.module.findExportByName("MkGvf_aHcPX"),
	il2cpp_type_get_type: () => Il2Cpp.module.findExportByName("pBfqkiezekS"),
	il2cpp_type_get_class_or_element_class: () => Il2Cpp.module.findExportByName("_nWpaWrROcJ"),
	il2cpp_type_get_name: () => Il2Cpp.module.findExportByName("YUMigIrKAEl"),
	il2cpp_type_is_byref: () => Il2Cpp.module.findExportByName("lDocxvYAMOr"),
	il2cpp_type_get_attrs: () => Il2Cpp.module.findExportByName("ITpBBfKrILU"),
	il2cpp_type_equals: () => Il2Cpp.module.findExportByName("PhmQLCnvpAI"),
	il2cpp_type_get_assembly_qualified_name: () => Il2Cpp.module.findExportByName("zWRIwnfkdTO"),
	il2cpp_type_get_reflection_name: () => Il2Cpp.module.findExportByName("fv_OIhYVdLx"),
	il2cpp_type_is_static: () => Il2Cpp.module.findExportByName("JltKruNqcBY"),
	il2cpp_type_is_pointer_type: () => Il2Cpp.module.findExportByName("bTyAhlXcnKU"),
	il2cpp_image_get_assembly: () => Il2Cpp.module.findExportByName("xqPODzIRaTU"),
	il2cpp_image_get_name: () => Il2Cpp.module.findExportByName("XJaaFs_raju"),
	il2cpp_image_get_filename: () => Il2Cpp.module.findExportByName("ReYOvvNHZgI"),
	il2cpp_image_get_entry_point: () => Il2Cpp.module.findExportByName("obgyYDTSH_l"),
	il2cpp_image_get_class_count: () => Il2Cpp.module.findExportByName("xlKkZ_HlOoW"),
	il2cpp_image_get_class: () => Il2Cpp.module.findExportByName("QIDqd_Tjarw"),
	il2cpp_capture_memory_snapshot: () => Il2Cpp.module.findExportByName("aXhnfviCMax"),
	il2cpp_free_captured_memory_snapshot: () => Il2Cpp.module.findExportByName("DLRcvnWVddJ"),
	il2cpp_set_find_plugin_callback: () => Il2Cpp.module.findExportByName("hMKKVYTSWcU"),
	il2cpp_register_log_callback: () => Il2Cpp.module.findExportByName("YUBJXIuliRR"),
	il2cpp_debugger_set_agent_options: () => Il2Cpp.module.findExportByName("dYJCqABrjWI"),
	il2cpp_is_debugger_attached: () => Il2Cpp.module.findExportByName("fEWSrzXgXOY"),
	il2cpp_register_debugger_agent_transport: () => Il2Cpp.module.findExportByName("EwhVYkmYPEs"),
	il2cpp_debug_foreach_method: () => Il2Cpp.module.findExportByName("EFooHlRazEP"),
	il2cpp_debug_get_method_info: () => Il2Cpp.module.findExportByName("YcVoijSmaVJ"),
	il2cpp_unity_install_unitytls_interface: () => Il2Cpp.module.findExportByName("ErskgTHBQel"),
	il2cpp_custom_attrs_from_class: () => Il2Cpp.module.findExportByName("IQULjCHPVIM"),
	il2cpp_custom_attrs_from_method: () => Il2Cpp.module.findExportByName("echNfJwzNAF"),
	il2cpp_custom_attrs_from_field: () => Il2Cpp.module.findExportByName("MIbXcShlnHt"),
	il2cpp_custom_attrs_get_attr: () => Il2Cpp.module.findExportByName("yLGQZwKhxMj"),
	il2cpp_custom_attrs_has_attr: () => Il2Cpp.module.findExportByName("OqgdnhYTbWM"),
	il2cpp_custom_attrs_construct: () => Il2Cpp.module.findExportByName("CtihQXqHdJm"),
	il2cpp_custom_attrs_free: () => Il2Cpp.module.findExportByName("cxusDKlymko"),
	il2cpp_class_set_userdata: () => Il2Cpp.module.findExportByName("SfmGsONeTcC"),
	il2cpp_class_get_userdata_offset: () => Il2Cpp.module.findExportByName("ngY_rMrrOdi"),
	il2cpp_set_default_thread_affinity: () => Il2Cpp.module.findExportByName("SIlVAbQPufC"),
	il2cpp_unity_set_android_network_up_state_func: () => Il2Cpp.module.findExportByName("IWuecfkKxEm"),
};

const version = "1.3.0";
let boardMaterial = null;
let buttonClickDelay = 0.0;
let menu = null;
let reference = null;
let referenceCollider = null;

let goopFishGunEnabled = false;
let goopFishDelay = 0;

let leftPrimary = false;
let leftSecondary = false;
let rightPrimary = false;
let rightSecondary = false;
let leftGrab = false;
let rightGrab = false;
let leftTrigger = false;
let rightTrigger = false;
let leftStick = false;
let rightStick = false;

let mobGunEnabled = false;
let prefabGunEnabled = false;
let spawnGunEnabled = false;
let lastGunTime = 0;

// Toggleable feature flags
let stashDupeEnabled = false;
let backpackDupeEnabled = false;
let stashAllowMoves = false;
let stashQOLFix = false;
let allowPutGBO = false;
let arenaItemKillerDisabled = false;

let whitelist: string[] = [];
let whitelistEnabled = true;
let wlFlyEnabled = false;
let wlRocketEnabled = false;
let wlFlareEnabled = false;
let wlCarEnabled = false;
let wlCrateEnabled = false;
let wlSuitcaseEnabled = false;
let wlBombEnabled = false;
let wlEggEnabled = false;
let wlBalloonEnabled = false;
let wlGiveawayEnabled = false;
let wlDisintegrateEnabled = false;
let wlGunBuffEnabled = false;
let wlSpazRainbowEnabled = false;
let wlTarget: any = null;
let wlLastGunTime = 0;

let followedPrefabObject: any = null;
let followedPrefabName: string = "";

let trapGunEnabled = false;

let orbitprefabs: any[] = [];

let rocketFistEnabled = false;
let boomspearFistEnabled = false;
let eggFistEnabled = false;
let dogFistEnabled = false;
let lastFistTime = 0;

// Weapon mod toggles
let infAmmoJetpack = false;
let infAmmoFlare = false;
let infAmmoZipline = false;
let infAmmoRevolver = false;
let infAmmoArena = false;
let infAmmoShotgun = false;
let infAmmoRPG = false;

let spawnMobEnabled = false;
let spawnMobGunEnabled = false;
let mobSpawnDelay = 0;

let kamehamehaEnabled = false;
let lastKameTime = 0;

let inPlayerSubMenu = false;

let chainEnabled = false;
let chainObjects: any[] = [];
const CHAIN_LENGTH = 10;
const CHAIN_SPACING = 0.35;

let domeEnabled = false;
let domeObjects: any[] = [];

let randomItemSpawnerEnabled = false;
let randomItemGunEnabled = false;
let randomizeAllItemsEnabled = false;
let lastRandomItemTime = 0;

let floatingMachineEnabled = false;
let floatingMachine: any = null;
let floatingMachineState = "up";
let floatingMachinePauseTimer = 0;
let floatingMachineRotation = 0;
let floatingChristmasEnabled = false;
let telekinesisGunEnabled = false;
let telekinesisTarget: any = null;
let floatingChristmas: any = null;
let floatingChristmasState = "up";
let floatingChristmasPauseTimer = 0;
let floatingChristmasRotation = 0;

let lastRocketTime = 0;
let lastBoomspearTime = 0;
let lastEggTime = 0;

let inPlayerMenu = false;

let fistFlyVelocity: [number, number, number] = [0, 0, 0];
let joystickFlyVelocity: [number, number, number] = [0, 0, 0];

let trailEnabled = false;
let trailObjects: any[] = [];
let trailPositions: { x: number, y: number, z: number }[] = [];
const TRAIL_LENGTH = 15;
const TRAIL_SPACING = 0.35;

let hueValue = 0;
let satValue = 0;
let scaleValue = 0;
let randomizeOnSpawn = false;
let gridSize = 4;
let flyTriggerEnabled = false;
let flySpeed = 10.0;

let spazRainbowEnabled = false;


let playerList: any[] = [];
let selectedPlayer: any = null;
let selectedPlayerName: string = "";
let showPlayerOptions = false;
let playerPositions: Map<string, any> = new Map();
let updateTimer = 0;
let dysonSphereEnabled = false;
let dysonSphereRings: any[] = [[], []];
let dysonSphereRingAngles: number[] = [0, 0];
let dysonSphereRingTilt: number = 0;
let dysonSphereTiltDirection: number = 1;

// Movement toggles
let flyEnabled = false;
let platformsEnabled = false;
let noclipEnabled = false;
let flySpeedIndex = 1;
let flySpeeds = [10, 25, 60, 150];
let longArmsLevel = 0;
let superJumpEnabled = false;
let dashEnabled = false;
let airControlEnabled = false;
let wallClimbEnabled = false;
let freezeSelfEnabled = false;
let speedBoostEnabled = false;
let speedMultiplier = 1;
let customGravityValue = -9.81;
let customGravityEnabled = false;

let spiralEnabled = false;
let spiralObjects: any[] = [];
let spiralAngle = 0;
let spiralHeight = 0;

let spiralChristmasEnabled = false;
let spiralChristmasObjects: any[] = [];
let spiralChristmasAngle = 0;
let spiralChristmasHeight = 0;

let deltaTime = 0.0;
let time = 0.0;
let frameCount = 0;

let thunderEnabled = false;
let thunderObject: any = null;

let buttonSound = 44;
let LerpMenu = false;
let menuscale = 0.9;

let leftPlatform = null;
let rightPlatform = null;

let flingGunEnabled = false;
let kickGunEnabled = false;
let teleportGunEnabled = false;
let colorGunEnabled = false;
let spazColorGunEnabled = false;
let selectedTeleportLocation = 0;
const teleportLocations = [
    "Lake",
    "Moon",
    "Sewers",
    "Spawn",
    "Water Tower",
    "Skybox",
    "Void"
];
const teleportCoords = [
    [-213.170, 56.764, -15.242],
    [1021.538, 980.105, 1054.145],
    [88.541, -103.024, 140.867],
    [-397.684, 2.135, -399.209],
    [49.446, 50.186, -33.340],
    [0, 500, 0],
    [0, -9999999, 0]
];

let orbiters: any[] = [];
let orbitPrefabs: any[] = [];
let orbitEnabled: boolean = false;
let orbitUpdateRunning: boolean = false;
let playerOrbitEnabled: boolean = false;
let playerOrbiters: any[] = [];

let jailGunEnabled = false;
let jailGunDelay = 0;

let audioManager = null;
let visualizer: any[] = [];

let giantChristmas: any = null;
let giantChristmasEnabled = false;
let giantChristmasSize = 3.0;

let giantMachine: any = null;
let giantMachineEnabled = false;
let giantMachineSize = 3.0;

let tpLakeEnabled = false;
let tpMoonEnabled = false;
let tpSewersEnabled = false;
let tpSpawnEnabled = false;
let tpWaterTowerEnabled = false;
let tpSkyboxEnabled = false;
let tpVoidEnabled = false;

let handTextObj = null;
let buttonNotifications: boolean = true;

let bgColor: [number, number, number, number] = [2.0, 2.5, 2.0, 1.0];
let textColor: [number, number, number, number] = [1.0, 0.7450981, 0.4901961, 1.0];
let buttonColor: [number, number, number, number] = [0.666, 0.333, 0.0, 1.0];
let buttonPressedColor: [number, number, number, number] = [0.333, 0.150, 0.0, 1.0];


let menuName: string = "Believes <b>Skidded</b> Menu <b>v1.0</b>";
let themeIndex = 0;
let buttonIndex = 0

let spawnBalloonEnabled = false;
let spawnHeartBalloonEnabled = false;
let spawnDelay = 0;;

let currentNotification: string = "";
let notifactionResetTime: number = 0;

let spamRainbowAllEnabled = false;

let tagGunDelay = 0.0;
let perviousSpawnKey = false;
let itemGunDelay = 0.0;
let GunPointer = null;
let GunLine = null;

const itemIDs = [
    "item_ac_cola","item_alphablade","item_anti_gravity_grenade","item_apple","item_arena_pistol",
    "item_arena_shotgun","item_arrow","item_arrow_bomb","item_arrow_heart","item_axe",
    "item_backpack","item_backpack_black","item_backpack_green","item_backpack_large_base",
    "item_balloon","item_banana","item_baseball_bat","item_basic_fishing_rod","item_beans",
    "item_big_cup","item_bloodlust_vial","item_boombox","item_boomerang","item_box_fan",
    "item_broccoli_grenade","item_broom","item_bubble_gun","item_burrito","item_butcherpipe",
    "item_butcherspear","item_butchersword","item_calculator","item_cardboard_box",
    "item_chakra","item_cluster_grenade","item_cola","item_cola_large","item_company_ration",
    "item_crossbow","item_crowbar","item_d20","item_demon_sword","item_disc",
    "item_disposable_camera","item_drill","item_dynamite","item_egg","item_eraser",
    "item_finger_board","item_fish_boomfish","item_fish_boot","item_fish_carp",
    "item_fish_gold_fish","item_fish_rainbow_trout","item_fish_salmon","item_fish_tuna",
    "item_flamethrower","item_flaregun","item_flashbang","item_flashlight","item_football",
    "item_friend_launcher","item_frying_pan","item_gameboy","item_glowstick","item_goldbar",
    "item_goldcoin","item_goop","item_great_sword","item_grenade","item_grenade_gold",
    "item_grenade_launcher","item_guided_boomerang","item_hammer_candy_cane","item_hatchet",
    "item_heart_gun","item_hookshot","item_hoverpad","item_impulse_grenade","item_jetpack",
    "item_joystick","item_keycard","item_lance","item_landmine","item_large_banana",
    "item_love_grenade","item_megaphone","item_metal_ball","item_metal_plate","item_metal_rod",
    "item_moneygun","item_mug","item_needle","item_nut","item_ogre_hands",
    "item_pickaxe","item_pinata_bat","item_pineapple","item_pipe","item_pistol_dragon",
    "item_plank","item_pelican_case", "item_plunger","item_pogostick","item_police_baton","item_popcorn",
    "item_portable_teleporter","item_pumpkin_bomb","item_revolver","item_revolver_gold",
    "item_ring_buoy","item_rope","item_rpg","item_rpg_cny","item_rpg_easter",
    "item_rubberducky","item_ruby","item_saddle","item_salmoncannon","item_sawblade",
    "item_sawblade_launcher","item_scissors","item_shield","item_shotgun","item_shovel",
    "item_shredder","item_skipole","item_snowball","item_snowboard","item_spear_candy_cane",
    "item_stapler","item_stash_grenade","item_steel_beam","item_stellarsword_blue",
    "item_stellarsword_gold","item_stick_bone","item_sticker_dispenser","item_sticky_dynamite",
    "item_stinky_cheese","item_tablet","item_tapedispenser","item_tele_grenade",
    "item_tele_pearl","item_teleport_gun","item_theremin","item_timebomb","item_toilet_paper",
    "item_trampoline","item_treestick","item_tripwire_explosive","item_trophy","item_truss",
    "item_turkey_leg","item_turkey_whole","item_ukulele","item_umbrella","item_unidentified",
    "item_uranium_chunk_l","item_uranium_chunk_m","item_uranium_chunk_s","item_viking_hammer",
    "item_war_fan","item_wheelhandle","item_whoopie","item_wood_log","item_wood_pallet",
    "item_wyrmpiercer","item_zipline_gun","item_zombie_meat"
];

let itemIndex = 0;

const mobIDs: { name: string; id: number }[] = [
    { name: "Angler",              id: 1  },
    { name: "AnglerMad",           id: 2  },
    { name: "Armstrong",           id: 3  },
    { name: "ArmstrongMad",        id: 4  },
    { name: "Banshee",             id: 5  },
    { name: "Bomb",                id: 6  },
    { name: "Bomber",              id: 7  },
    { name: "BomberFlashbang",     id: 8  },
    { name: "BomberMad",           id: 9  },
    { name: "Chicken",             id: 10 },
    { name: "Cyst",                id: 11 },
    { name: "FakeGorilla",         id: 12 },
    { name: "BigHead",             id: 13 },
    { name: "RedGreen",            id: 14 },
    { name: "Phantom",             id: 15 },
    { name: "EvilEye",             id: 16 },
    { name: "GiantThrower",        id: 17 },
    { name: "RedGreenMad",         id: 18 },
    { name: "Spider",              id: 19 },
    { name: "FlyingSwarm",         id: 20 },
    { name: "NextBot",             id: 21 },
    { name: "Segway",              id: 22 },
    { name: "NextBotStatic",       id: 23 },
    { name: "EvilEyePinata",       id: 24 },
    { name: "EvilEyePinataLarge",  id: 25 },
    { name: "Lanky",               id: 26 },
    { name: "Blob",                id: 27 },
    { name: "Cutie",               id: 28 },
    { name: "SpiderCave",          id: 29 },
    { name: "ForestMob",           id: 30 },
    { name: "Mimic",               id: 31 },
    { name: "GraveyardBoss",       id: 32 },
    { name: "Ringmaster",          id: 33 },
    { name: "Puppet",              id: 34 },
    { name: "PolypMass",           id: 35 },
    { name: "RobotDog",            id: 36 },
    { name: "Shadow",              id: 37 },
    { name: "Heart",               id: 38 },
    { name: "Slimey",              id: 39 },
    { name: "ShadowBoss",          id: 40 },
    { name: "BigShark",            id: 41 },
    { name: "EdenZombie",          id: 42 },
    { name: "Skinwalker",          id: 43 },
];

const prefabList = [
    "Shipwheel",
    "TeleportMachine",
    "FourLeafQuest_FourLeafSpawner",
    "EasterEgg_QuestSpawner",
    "RadarPartSpawner",
    "SimpleKeypadDoor",
    "GiantController_GraveyardBoss_backup",
    "MetaCameraControls",
    "GrenadeProjectile",
    "LaserMirror",
    "TeleportMachine",
    "mom_pillow",
    "RiggedPlank",
    "SharkScareTriggerObject",
    "Uvula",
    "BaitShopButton_Spawner",
    "NetworkedLever_SecretLeft",
    "CoreTeleporter",
    "LaserSource",
    "LaserSink",
    "grababble_fish_paper_message",
    "AutoDestroyItem_OilSplatter",
    "AutoDestroyItem_Splash0",
    "AutoDestroyItem_Splash1",
    "AutoDestroyItem_Splash2",
    "AutoDestroyItem_Splash3",
    "AutoDestroyItem_Splash4",
    "AutoDestroyItem_Splash5",
    "BarrelBeansDynamic",
    "BarrelBeansStatic",
    "BarrelExplodingDynamic",
    "BarrelExplodingStatic",
    "BarrelOilDynamic",
    "BarrelOilStatic",
    "Basketball",
    "BigBanana",
    "BigHatchdoorNetObject",
    "BigWheelhandleSpawner",
    "BonfireController",
    "BrainPowerPlug",
    "ChoppableTreeManager",
    "ChristmasBox",
    "ChristmasBoxManager",
    "ClawMachineNetObject",
    "DiggableGrave",
    "DummyPlayerTarget",
    "DummyTarget",
    "Duplicator",
    "EscherToyBlockObject",
    "ExplosiveEgg",
    "ExplosiveEggClustered",
    "FlareGunProjectile",
    "FortuneTellerNet",
    "FuelCanisterNetObject",
    "FuelCanisterSpawner",
    "GenericWorldItemSpawner",
    "GiantRockObject",
    "GiantRockObject_Fire",
    "GreenscreenNET",
    "HatchdoorGrabHandle",
    "HatchdoorNetObject",
    "HellAltar",
    "HH_LockedDoor",
    "HingedDoorNetworked",
    "HordeMobController",
    "HordeMobLobbyHandler",
    "InflatedBalloon",
    "InflatedHeartBalloon",
    "ItemSellingMachineController",
    "KeypadDoorNetObject",
    "LakePineapple_Spawner",
    "Landmine",
    "LeaderBoardMonsterKill",
    "LockedDoor_KeySpawner",
    "LockedShippingContainer_Quest",
    "LogQuestItemSpawner",
    "LootLantern",
    "Mausoleum_01",
    "MazeManager",
    "MimicSpawner_CemeteryTile1",
    "MimicSpawner_CemeteryTile3",
    "MomToyBlockObject",
    "MomToyBlockObject_DisappearOnDrop",
    "MountainKey_Spawner",
    "MovieTheater",
    "Net",
    "NetGameTimeManager",
    "NetLootSpawnGroup",
    "NetMobSpawnGroup",
    "NetPlayer",
    "Pillar_Arched_Broken_01",
    "RamEventNet",
    "remote_controller_receiver",
    "RobotDogRPG",
    "RPGRocket",
    "RPGRocketEgg",
    "RPGRocketSpear",
    "RuinTower_FloatingPlatform",
    "RuinTower_FloatingSmall",
    "ScaffoldTrap",
    "SkiRaceController",
    "Snail_Spawner",
    "SpaceshipTeleporter",
    "SpawnableZipline",
    "Spawner_Key",
    "StickyAnchor",
    "TeleportationManager",
    "ThunderController",
    "TubeMonster",
    "Vehicle_Buggy",
    "VHSQuests_VHSSpawner",
    "WinterFilm_ReelSpawner",
];
let mobIndex = 0;
let mobGunDelay = 0.0;
let prefabIndex = 0; 


Il2Cpp.perform(() => {
    const images = {
        "AnimalCompany": Il2Cpp.domain.assembly("AnimalCompany").image,
        "UnityEngine.CoreModule": Il2Cpp.domain.assembly("UnityEngine.CoreModule").image,
        "UnityEngine.PhysicsModule": Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image,
        "UnityEngine.UIModule": Il2Cpp.domain.assembly("UnityEngine.UIModule").image,
        "UnityEngine.UI": Il2Cpp.domain.assembly("UnityEngine.UI").image,
        "UnityEngine.TextRenderingModule": Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image,
        "PhotonFusionNetworking": Il2Cpp.domain.assembly("Fusion.Runtime").image,
        "PhotonFusionNetworkingRealtime": Il2Cpp.domain.assembly("Fusion.Realtime").image,
        "Unity.TextMeshPro": Il2Cpp.domain.assembly("Unity.TextMeshPro").image,
        "UnityEngine.XRModule": Il2Cpp.domain.assembly("UnityEngine.XRModule").image,
        "UnityEngine.UnityWebRequestModule": Il2Cpp.domain.assembly("UnityEngine.UnityWebRequestModule").image,
        "UnityEngine.AudioModule": Il2Cpp.domain.assembly("UnityEngine.AudioModule").image
    };

    const AssemblyCSharp = images["AnimalCompany"];
    const UnityEngineCore = images["UnityEngine.CoreModule"];
    const UnityEnginePhysics = images["UnityEngine.PhysicsModule"];
    const UnityEngineUI = images["UnityEngine.UI"];
    const UnityEngineUIModule = images["UnityEngine.UIModule"];
    const UnityEngineTextRendering = images["UnityEngine.TextRenderingModule"];
    const PhotonFusionNetworking = images["PhotonFusionNetworking"];
    const UnityEngineXR = images["UnityEngine.XRModule"];
    const UnityEngineAudio = images["UnityEngine.AudioModule"];

    const GTPlayerClass = AssemblyCSharp.class("AnimalCompany.GorillaLocomotion");
    const PCClass = AssemblyCSharp.class("AnimalCompany.PlayerController");
    const NetPlayer = AssemblyCSharp.class("AnimalCompany.NetPlayer");
    const GBIClass = AssemblyCSharp.class("AnimalCompany.GrabbableItem");
    const PrefabGen = AssemblyCSharp.class("AnimalCompany.PrefabGenerator");
    const SFXManager = AssemblyCSharp.class("AnimalCompany.SFXManager");
    const ParticleManagerClass = AssemblyCSharp.class("AnimalCompany.ParticleManager");
    const NetworkObjectClass = PhotonFusionNetworking.class("Fusion.NetworkObject");
    const NManager = AssemblyCSharp.class("AnimalCompany.NetworkManager");
    const GorillaReportButton = AssemblyCSharp.class("AnimalCompany.ComputerTerminalKey");
    const InputDevices = UnityEngineXR.class("UnityEngine.XR.InputDevices");
    const CommonUsages = UnityEngineXR.class("UnityEngine.XR.CommonUsages");

    const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
    const Object = UnityEngineCore.class("UnityEngine.Object");
    const Vector3 = UnityEngineCore.class("UnityEngine.Vector3");
    const Quaternion = UnityEngineCore.class("UnityEngine.Quaternion");
    const Time = UnityEngineCore.class("UnityEngine.Time");
    const Resources = UnityEngineCore.class("UnityEngine.Resources");
    const Material = UnityEngineCore.class("UnityEngine.Material");
    const Renderer = UnityEngineCore.class("UnityEngine.Renderer");
    const Shader = UnityEngineCore.class("UnityEngine.Shader");
    const Color = UnityEngineCore.class("UnityEngine.Color");
    const RectTransform = UnityEngineCore.class("UnityEngine.RectTransform");
    const LineRenderer = UnityEngineCore.class("UnityEngine.LineRenderer");
    const PlayerPrefs = UnityEngineCore.class("UnityEngine.PlayerPrefs");
    const GBOClass = AssemblyCSharp.class("AnimalCompany.GrabbableObject");
    const Light = UnityEngineCore.class("UnityEngine.Light");
    const AudioSource = UnityEngineAudio.class("UnityEngine.AudioSource");

    const MeshCollider = UnityEnginePhysics.class("UnityEngine.MeshCollider");
    const BoxCollider = UnityEnginePhysics.class("UnityEngine.BoxCollider");
    const Collider = UnityEnginePhysics.class("UnityEngine.Collider");
    const Rigidbody = UnityEnginePhysics.class("UnityEngine.Rigidbody");
    const Physics = UnityEnginePhysics.class("UnityEngine.Physics");

    const Canvas = UnityEngineUIModule.class("UnityEngine.Canvas");
    const CanvasScaler = UnityEngineUI.class("UnityEngine.UI.CanvasScaler");
    const GraphicRaycaster = UnityEngineUI.class("UnityEngine.UI.GraphicRaycaster");
    const Text = UnityEngineUI.class("UnityEngine.UI.Text");
    const Font = UnityEngineTextRendering.class("UnityEngine.Font");

    const GTPlayer = GTPlayerClass.field("<Instance>k__BackingField").value;
    const rigidbody = GTPlayer.field("_playerRigidBody").value;

    const UberShader = Shader.method("Find").invoke(Il2Cpp.string("Universal Render Pipeline/Unlit"));
    const TextShader = Shader.method("Find").invoke(Il2Cpp.string("UI/Default"));

    const zeroVector = Vector3.field("zeroVector").value;
    const oneVector = Vector3.field("oneVector").value;
    const identityQuaternion = Quaternion.field("identityQuaternion").value;

    const NULL = Il2Cpp.reference(Il2Cpp.domain.assembly("mscorlib").image.class("System.Object").alloc());

    const instanceField = GTPlayerClass.fields.find(f => f.name.includes("Instance"));
    const instance = instanceField ? instanceField.value : null;


    const rightHandTransform = instance ? instance.field("rightHandTransform").value : null;
    const leftHandTransform = instance ? instance.field("leftHandTransform").value : null;
    const headCollider = instance.field("headCollider").value;
    const bodyCollider = instance.field("bodyCollider").value;
    const leftHandFollower = instance.field("leftHandFollower").value;
    const rightHandFollower = instance.field("rightHandFollower").value;
    const playerRigidBody = instance.field("_playerRigidBody").value;

    const arial = Resources
        .method("GetBuiltinResource", 1)
        .inflate(Font)
        .invoke(Il2Cpp.string("Arial.ttf"));

    // ─── Helpers ──────────────────────────────────────────────────────────────

    function Destroy(object) {
        Object.method("Destroy", 1).invoke(object);
    }
    

function requestStateAuthoritySafe(target: any): void {
    try {
        if (!target || target.isNull()) return;
        const netObj = target.method("get_Object").invoke();
        if (netObj && !netObj.isNull()) {
            netObj.method("RequestStateAuthority").invoke();
        }
    } catch(e) {}
}

function getHeldGrabbable() {
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!player) return null;
        const interactor = player.method("GetHandInteractor", 1).invoke(0);
        if (!interactor) return null;
        const itemAnchor = interactor.field("_itemAnchor").value;
        if (!itemAnchor) return null;
        return itemAnchor.method("get_grabbableObject").invoke();
    } catch(e) {
        return null;
    }
}

    function normalizeWhitelistToken(value: any): string {
    try {
        if (value == null) return "";
        if (typeof value === "string") return value.trim().toLowerCase();
        if (typeof value === "number") return String(value).trim();
        if (value.content != null) return String(value.content).trim();
        return String(value).trim();
    } catch(_) {
        return "";
    }
}


function readVec3Components(vec: any): [number, number, number] {
    return [
        (vec.field("x").value as number) || 0,
        (vec.field("y").value as number) || 0,
        (vec.field("z").value as number) || 0
    ];
}

function smoothVec3(state: [number, number, number], target: [number, number, number], amount: number = 0.18) {
    state[0] = state[0] + ((target[0] - state[0]) * amount);
    state[1] = state[1] + ((target[1] - state[1]) * amount);
    state[2] = state[2] + ((target[2] - state[2]) * amount);
    return state;
}

function normalizeXZ(x: number, z: number): [number, number] {
    const mag = Math.sqrt((x * x) + (z * z));
    if (mag < 0.0001) return [0, 1];
    return [x / mag, z / mag];
}

function selfRPC(fn: () => void) {
    let _selfRPCBypass = false;
    _selfRPCBypass = true;
    try { fn(); } finally { _selfRPCBypass = false; }
}

function getPlayerWhitelistTokens(player: any): string[] {
    const tokens: string[] = [];
    try {
        const name = player.method("get_displayName").invoke();
        if (name && !name.isNull()) tokens.push(normalizeWhitelistToken(name));
    } catch(_) {}
    try {
        const userId = player.field("_userID").value;
        if (userId) tokens.push(normalizeWhitelistToken(userId));
    } catch(_) {}
    try {
        const playerId = player.method("get_playerId").invoke();
        if (playerId && !playerId.isNull()) tokens.push(normalizeWhitelistToken(playerId));
    } catch(_) {}
    return tokens;
}

function isPlayerWhitelisted(player: any): boolean {
    if (!whitelistEnabled) return true;
    try {
        let playerName = "";
        try {
            playerName = player.method("get_displayName").invoke().toString();
        } catch(e) {
            try {
                playerName = player.field("_displayName").value.toString();
            } catch(e2) {}
        }
        if (!playerName) return false;
        return whitelist.includes(playerName);
    } catch(e) {
        return false;
    }
}

function addToWhitelist(player: any): void {
    const tokens = getPlayerWhitelistTokens(player);
    for (const token of tokens) {
        if (!whitelist.includes(token)) whitelist.push(token);
    }
}

function removeFromWhitelist(player: any): void {
    const tokens = getPlayerWhitelistTokens(player);
    whitelist = whitelist.filter(w => !tokens.includes(w));
}

function getWhitelistTarget(gunData: any): any {
    if (!gunData || !gunData.ray || gunData.ray.isNull()) return null;
    try {
        const hitPoint = gunData.endPosition;
        const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
        let closestPlayer = null;
        let closestDist = 8.0;
        
        for (let i = 0; i < allPlayers.length; i++) {
            const p = allPlayers.get(i);
            if (!p || p.isNull() || playerIsLocal(p)) continue;
            if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
            const pPos = getTransform(p).method("get_position").invoke();
            const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
            if (dist < closestDist) {
                closestDist = dist;
                closestPlayer = p;
            }
        }
        return closestPlayer;
    } catch(e) {
        return null;
    }
}

    function renderGun() {
    const StartPosition = rightHandTransform.method("get_position").invoke();
    const Direction = rightHandTransform.method("get_forward").invoke();

    const rayStartPosition = Vector3.method("op_Addition").invoke(
        StartPosition,
        Vector3.method("op_Multiply").invoke(Direction, 0.08)
    );

    const layerMask = -1;
    let finalRay = null;
    let EndPosition;

    try {
        const hits = Physics.method("RaycastAll", 5).invoke(rayStartPosition, Direction, 100.0, layerMask, 2);
        if (hits && !hits.isNull() && hits.length > 0) {
            let bestDistance = Number.POSITIVE_INFINITY;
            for (let i = 0; i < hits.length; i++) {
                const hit = hits.get(i);
                if (!hit || hit.isNull?.()) continue;
                const hitPoint = hit.method("get_point").invoke();
                const distance = Vector3.method("Distance").invoke(hitPoint, StartPosition) as number;
                if (distance < 0.08 || distance >= bestDistance) continue;
                bestDistance = distance;
                finalRay = hit;
            }
        }
    } catch(_) {}

    if (finalRay) {
        EndPosition = finalRay.method("get_point").invoke();
    } else {
        EndPosition = Vector3.method("op_Addition").invoke(
            StartPosition,
            Vector3.method("op_Multiply").invoke(Direction, 50)
        );
    }

    if (GunPointer == null || GunPointer.isNull?.()) {
        GunPointer = createObject(EndPosition, identityQuaternion, [0.08, 0.08, 0.08], 0, [1, 0.2, 0.2, 1]);
        try { Destroy(getComponent(GunPointer, Collider)); } catch(_) {}
    }
    GunPointer.method("SetActive").invoke(true);
    getTransform(GunPointer).method("set_position").invoke(EndPosition);
    const pMat = getComponent(GunPointer, Renderer).method("get_material").invoke();
    pMat.method("set_shader").invoke(TextShader);
    pMat.method("set_color").invoke(rightTrigger ? [1, 0, 0, 1] : [1, 0.5, 0, 1]);

    if (GunLine == null || GunLine.isNull?.()) {
        const lineObj = createObject(zeroVector, identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
        GunLine = addComponent(lineObj, LineRenderer);
    } else {
        GunLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
    }
    const lineMat = GunLine.method("get_material").invoke();
    lineMat.method("set_shader").invoke(TextShader);
    GunLine.method("set_startColor").invoke([1, 0.2, 0.2, 1]);
    GunLine.method("set_endColor").invoke([1, 0.2, 0.2, 1]);
    GunLine.method("set_startWidth").invoke(0.02);
    GunLine.method("set_endWidth").invoke(0.02);
    GunLine.method("set_positionCount").invoke(2);
    GunLine.method("set_useWorldSpace").invoke(true);
    GunLine.method("SetPosition").invoke(0, StartPosition);
    GunLine.method("SetPosition").invoke(1, EndPosition);

    return { ray: finalRay, gunPointer: GunPointer, endPosition: EndPosition };
}

    function getHeldItem() {
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!player) return null;
        const interactor = player.method("GetHandInteractor", 1).invoke(0);
        if (!interactor) return null;
        const itemAnchor = interactor.field("_itemAnchor").value;
        if (!itemAnchor) return null;
        return itemAnchor.method("get_grabbableObject").invoke();
    } catch(e) {
        return null;
    }
}

    function spawnNetworkPrefab(prefabName: string, pos: any, rot: any): any {
    try {
        const runner = PrefabGen.field("_instance").value.method("get_runner").invoke();
        if (!runner || runner.isNull()) return null;
        
        const sources = runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = sources.method("get_Count").invoke();
        
        for (let i = 0; i < count; i++) {
            try {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc.includes(prefabName)) {
                    const no = source.method("WaitForResult").invoke();
                    if (!no || no.isNull()) return null;
                    
                    const makeZeroForType = (type: any): any => {
                        if (type.class.isEnum || type.isPrimitive) return 0;
                        if (!type.class.isValueType) return NULL;
                        const fields = type.class.fields.filter((f: any) => !f.isStatic);
                        if (fields.length === 0) return 0;
                        return fields.map((f: any) => makeZeroForType(f.type));
                    };
                    
                    const buildNullableArg = (nullableType: any, hasValue: boolean, value: any): any => {
                        const fields = nullableType.class.fields.filter((f: any) => !f.isStatic);
                        return fields.map((f: any) => {
                            const lname = f.name.toLowerCase();
                            if (lname.includes("hasvalue")) return hasValue ? 1 : 0;
                            if (lname === "value") return hasValue ? value : makeZeroForType(f.type);
                            return makeZeroForType(f.type);
                        });
                    };
                    
                    const normalizeValue = (type: any, value: any): any => {
                        if (typeof value === "boolean") return value ? 1 : 0;
                        if (value instanceof Il2Cpp.ValueType) {
                            const fields = type.class.fields.filter((f: any) => !f.isStatic);
                            if (fields.length === 0) return 0;
                            return fields.map((f: any) => normalizeValue(f.type, f.bind(value).value));
                        }
                        if (Array.isArray(value)) return value.map((v: any) => normalizeValue(type, v));
                        return value;
                    };
                    
                    const buildNullableFromValueType = (nullableType: any, valueType: any): any => {
                        return buildNullableArg(nullableType, true, normalizeValue(valueType.type, valueType));
                    };
                    
                    let spawnMethod = null;
                    for (const m of runner.method("Spawn").overloads()) {
                        if (m.parameterCount !== 6 || m.isGeneric) continue;
                        const p = m.parameters;
                        if (p[0].type.name.includes("Fusion.NetworkObject") &&
                            p[1].type.name.startsWith("System.Nullable") && p[1].type.name.includes("Vector3") &&
                            p[2].type.name.startsWith("System.Nullable") && p[2].type.name.includes("Quaternion") &&
                            p[3].type.name.startsWith("System.Nullable") && p[3].type.name.includes("PlayerRef") &&
                            p[4].type.name.includes("OnBeforeSpawned") &&
                            p[5].type.name.includes("NetworkSpawnFlags")) {
                            spawnMethod = m;
                            break;
                        }
                    }
                    
                    if (!spawnMethod) return null;
                    
                    const posArg = buildNullableFromValueType(spawnMethod.parameters[1].type, pos);
                    const rotArg = buildNullableFromValueType(spawnMethod.parameters[2].type, rot);
                    const authArg = buildNullableArg(spawnMethod.parameters[3].type, false, makeZeroForType(spawnMethod.parameters[3].type));
                    const onBeforeArg = spawnMethod.parameters[4].type.class.isValueType ? makeZeroForType(spawnMethod.parameters[4].type) : NULL;
                    
                    return spawnMethod.bind(runner).invoke(no, posArg, rotArg, authArg, onBeforeArg, 0);
                }
            } catch(_) { }
        }
    } catch(e) {
        console.error("spawnNetworkPrefab error: " + e);
    }
    return null;
}


   function spawnChristmasBox(pos: any, rot: any): any {
    try {
        const paths = [
            "ChristmasBox",
            "prefab/ChristmasBox", 
            "item_prefab/ChristmasBox",
            "ChristmasBoxPrefab"
        ];
        
        for (let path of paths) {
            try {
                const result = PrefabGen.method("SpawnItem", 4).invoke(
                    Il2Cpp.string(path),
                    pos,
                    rot,
                    NULL
                );
                if (result && !result.isNull()) {
                    console.log("Spawned ChristmasBox with path: " + path);
                    return result;
                }
            } catch(e) {}
        }
        
        const runner = PrefabGen.field("_instance").value.method("get_runner").invoke();
        if (runner && !runner.isNull()) {
            const sources = runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
            const count = sources.method("get_Count").invoke();
            
            for (let i = 0; i < count; i++) {
                const source = sources.method("get_Item").invoke(i);
                const desc = source.method("get_Description").invoke().toString();
                if (desc === "ChristmasBox" || desc.includes("ChristmasBox")) {
                    const no = source.method("WaitForResult").invoke();
                    if (no && !no.isNull()) {
                        try {
                            const result = runner.method("Spawn", 3).invoke(no, pos, rot);
                            return result;
                        } catch(e) {}
                    }
                }
            }
        }
        
        return null;
    } catch(e) {
        console.log("spawnChristmasBox error: " + e);
        return null;
    }
}


function updateOrbit() {
    if (!orbitEnabled) return;
    if (orbiters.length === 0) return;
    
    try {
        const headPos = getTransform(headCollider).method("get_position").invoke();
        const deltaTime = Time.method("get_deltaTime").invoke();
        const radius = 3.0;
        const speed = 1.5;
        
        for (let i = 0; i < orbiters.length; i++) {
            const orb = orbiters[i];
            if (!orb || !orb.obj || orb.obj.isNull()) {
                console.log("Orbiter " + i + " is null, removing");
                orbiters.splice(i, 1);
                i--;
                continue;
            }
            
            orb.angle += speed * deltaTime;
            if (orb.angle > Math.PI * 2) orb.angle -= Math.PI * 2;
            
            const x = headPos.field("x").value + Math.cos(orb.angle) * radius;
            const z = headPos.field("z").value + Math.sin(orb.angle) * radius;
            const y = headPos.field("y").value + 1.0;
            
            try {
                const tf = orb.obj.method("get_transform").invoke();
                tf.method("set_position").invoke([x, y, z]);
            } catch(e) {
                console.log("Failed to update position for orb " + i);
            }
        }
    } catch(e) {
        console.log("Update orbit error: " + e);
    }
}


function cleanupOrbiters() {
    console.log("Cleaning up " + orbitPrefabs.length + " orbiters");
    for (let i = 0; i < orbitPrefabs.length; i++) {
        const orb = orbitPrefabs[i];
        if (orb && !orb.isNull()) {
            try {
                const runner = orb.method("get_Runner").invoke();
                if (runner && !runner.isNull()) {
                    runner.method("Despawn").invoke(orb);
                } else {
                    Object.method("Destroy", 1).invoke(orb);
                }
            } catch(e) {
                try {
                    Object.method("Destroy", 1).invoke(orb);
                } catch(e2) {}
            }
        }
    }
    orbiters = [];
    orbitPrefabs = [];
    console.log("Cleanup complete");
}

    function getComponent(obj: any, type) {
        return obj.method("GetComponent", 1).inflate(type).invoke();
    }

    function addComponent(obj: any, type) {
        return obj.method("AddComponent", 1).inflate(type).invoke();
    }

    function getTransform(obj: any) {
        return obj.method("get_transform").invoke();
    }

    function world2Player(position) {
        position = Vector3.method("op_Subtraction", 2).invoke(position, getTransform(bodyCollider).method("get_position").invoke());
        position = Vector3.method("op_Addition", 2).invoke(position, getTransform(GTPlayer).method("get_position").invoke());
        return position;
    }

    function teleportPlayer(position) {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!player) return;
        player.method("RPC_Teleport").invoke(world2Player(position));
    }

    function playerIsLocal(player) {
        return player.method("get_IsMine").invoke();
    }

    function kickPlayer(player) {
        const PrefabGenerator = AssemblyCSharp.class("AnimalCompany.NetSessionRPCs");
        const netinst = PrefabGenerator.field("_instance").value;
        if (!netinst) return null;
        const kickplr = PrefabGenerator.method("KickPlayer");
        if (!kickplr) return null;
        const rpckickplr = netinst.method("RPC_KickPlayer");
        if (!rpckickplr) return null;
        const plruserID = player.field("_userID").value;
        if (!plruserID) return null;
        const parsedid = Il2Cpp.corlib.class("System.Guid").method("Parse").invoke(plruserID);
        rpckickplr.invoke(parsedid);
        kickplr.invoke(plruserID);
    }

    function kickAllPlayers() {
        try {
            let kickCount = 0;
            const rigs = Object.method("FindObjectsOfType").inflate(NetPlayer).invoke();
            for (let i = 0; i < rigs.length; i++) {
                const rig = rigs.get(i);
                if (playerIsLocal(rig)) continue;
                kickPlayer(rig);
                kickCount++;
            }
            console.log(`[+] Kicked ${kickCount} players`);
            sendNotification(`Kicked ${kickCount} players`, false);
        } catch (e) {
            console.log(`[-] Error in kickAllPlayers: ${e}`);
        }
    }

    function UnlockAll() {
        const appClass = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.App");
        const appStateClass = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.AppState");
        const netSessionStateClass = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.UserState");
        const netSessionStateClass2 = Il2Cpp.domain.assembly("AnimalCompany").image.class("AnimalCompany.UserInventoryState");
        const stateObject = appClass.method("get_state").invoke();
        const netSessionObject = appStateClass.method("get_user").bind(stateObject).invoke();
        const invObject = netSessionStateClass.method("get_inventory").bind(netSessionObject).invoke();
        const moderateRoomObject = netSessionStateClass.method("get_isDeveloper").bind(netSessionObject).invoke();
        const devallitemsObject = netSessionStateClass2.method("get_devOwnAllAvatarItemsOverride").bind(invObject).invoke();
        moderateRoomObject.method("set_value").invoke(true);
        devallitemsObject.method("set_value").invoke(true);
    }

    function spawnItemAtPos(bareID: string, pos: any, rot: any): any {
        try {
            const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(bareID));
            if (prefab && !prefab.isNull()) {
                const result = PrefabGen.method("SpawnItem", 4).invoke(prefab, pos, rot, NULL);
                if (result && !result.isNull()) return result;
            }
            const result2 = PrefabGen.method("SpawnItem", 4).invoke(Il2Cpp.string(bareID), pos, rot, NULL);
            if (result2 && !result2.isNull()) return result2;
            return PrefabGen.method("SpawnItem", 4).invoke(Il2Cpp.string("item_prefab/" + bareID), pos, rot, NULL);
        } catch (e) {
            return null;
        }
    }

    // ─── Movement helpers ─────────────────────────────────────────────────────

    function updateFly() {
        try {
            const rb = playerRigidBody;
            rb.method("set_useGravity").invoke(false);
            rb.method("set_velocity").invoke(zeroVector);

            const up = Vector3.field("upVector").value;
            const down = Vector3.method("op_Negation").invoke(up);
            const speed = 3.0;

            if (leftGrab && rightGrab) {
            } else if (leftGrab) {
                rb.method("set_velocity").invoke(Vector3.method("op_Multiply").invoke(up, speed));
            } else if (rightGrab) {
                rb.method("set_velocity").invoke(Vector3.method("op_Multiply").invoke(down, speed));
            }
        } catch (e) {
            console.log("Fly error: " + e);
        }
    }

    function disableFly() {
        try {
            playerRigidBody.method("set_useGravity").invoke(true);
        } catch (e) { }
    }

    function updatePlatforms() {
        try {
            if (leftGrab) {
                if (leftPlatform == null) {
                    leftPlatform = GameObject.method("CreatePrimitive").invoke(3); 
                    const col = getComponent(leftPlatform, Collider);
                    const rend = getComponent(leftPlatform, Renderer);
                    const mat = rend.method("get_material").invoke();
                    mat.method("set_shader").invoke(UberShader);
                    mat.method("set_color").invoke([0.2, 0.6, 1.0, 1.0]);
                    const rb = addComponent(leftPlatform, Rigidbody);
                    rb.method("set_isKinematic").invoke(true);
                }
                const lPos = leftHandTransform.method("get_position").invoke();
                const downOffset = Vector3.method("op_Multiply").invoke(Vector3.field("upVector").value, -0.15);
                const platPos = Vector3.method("op_Addition").invoke(lPos, downOffset);
                getTransform(leftPlatform).method("set_position").invoke(platPos);
                getTransform(leftPlatform).method("set_localScale").invoke([0.4, 0.05, 0.4]);
                leftPlatform.method("SetActive").invoke(true);
            } else {
                if (leftPlatform != null) {
                    leftPlatform.method("SetActive").invoke(false);
                }
            }

            if (rightGrab) {
                if (rightPlatform == null) {
                    rightPlatform = GameObject.method("CreatePrimitive").invoke(3);
                    const rend = getComponent(rightPlatform, Renderer);
                    const mat = rend.method("get_material").invoke();
                    mat.method("set_shader").invoke(UberShader);
                    mat.method("set_color").invoke([1.0, 0.4, 0.2, 1.0]);
                    const rb = addComponent(rightPlatform, Rigidbody);
                    rb.method("set_isKinematic").invoke(true);
                }
                const rPos = rightHandTransform.method("get_position").invoke();
                const downOffset = Vector3.method("op_Multiply").invoke(Vector3.field("upVector").value, -0.15);
                const platPos = Vector3.method("op_Addition").invoke(rPos, downOffset);
                getTransform(rightPlatform).method("set_position").invoke(platPos);
                getTransform(rightPlatform).method("set_localScale").invoke([0.4, 0.05, 0.4]);
                rightPlatform.method("SetActive").invoke(true);
            } else {
                if (rightPlatform != null) {
                    rightPlatform.method("SetActive").invoke(false);
                }
            }
        } catch (e) {
            console.log("Platform error: " + e);
        }
    }

    function destroyPlatforms() {
        try {
            if (leftPlatform != null) { Destroy(leftPlatform); leftPlatform = null; }
            if (rightPlatform != null) { Destroy(rightPlatform); rightPlatform = null; }
        } catch (e) { }
    }


    // ─── Menu rendering ───────────────────────────────────────────────────────

    function renderMenuText(canvasObject, text: string = "", color: [number, number, number, number] = [1, 1, 1, 1], pos = zeroVector, size = oneVector) {
        const title = addComponent(createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(canvasObject)), Text);
        title.method("set_text").invoke(Il2Cpp.string(text));
        title.method("set_font").invoke(arial);
        title.method("set_fontSize").invoke(1);
        title.method("set_color").invoke(color);
        title.method("set_fontStyle").invoke(2);
        title.method("set_alignment").invoke(4);
        title.method("set_resizeTextForBestFit").invoke(true);
        title.method("set_resizeTextMinSize").invoke(0);
        const rectTransform = getComponent(title, RectTransform);
        rectTransform.method("set_sizeDelta").invoke(size);
        rectTransform.method("set_position").invoke(pos);
        rectTransform.method("set_rotation").invoke(Quaternion.method("Euler").invoke(180.0, 90.0, 90.0));
    }

    function createObject(pos = zeroVector, rot = identityQuaternion, scale = oneVector, primitiveType: number = 3, colorArr: [number, number, number, number] = [1, 1, 1, 1], parent = null) {
        const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);
        const renderer = getComponent(obj, Renderer);
        if (colorArr[3] == 0) {
            renderer.method("set_enabled").invoke(false);
        } else {
            const material = renderer.method("get_material").invoke();
            material.method("set_shader").invoke(UberShader);
            material.method("set_color").invoke(colorArr);
        }
        const transform = getTransform(obj);
        if (parent != null) transform.method("SetParent", 2).invoke(parent, false);
        transform.method("set_position").invoke(pos);
        transform.method("set_rotation").invoke(rot);
        transform.method("set_localScale").invoke(scale);
        return obj;
    }

    function sendNotification(NotificationText: string = "", requiresReload: boolean = true, clearTime: number = 5) {
        const isOld = (currentNotification == NotificationText);
        notifactionResetTime = time + clearTime;
        currentNotification = NotificationText;
        if (requiresReload && !isOld) reloadMenu();
    }

    let righthand = false;

    function renderMenu() {
        menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
        Destroy(getComponent(menu, BoxCollider));

        const menuBackground = createObject([0.1, 0, 0], identityQuaternion, [0.1, 1, 1], 3, bgColor, getTransform(menu));
        Destroy(getComponent(menuBackground, BoxCollider));

        const canvasObject = createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(menu));
        const canvas = addComponent(canvasObject, Canvas);
        Destroy(getComponent(canvasObject, BoxCollider));

        const canvasScaler = addComponent(canvasObject, CanvasScaler);
        addComponent(canvasObject, GraphicRaycaster);
        canvas.method("set_renderMode").invoke(2);
        canvasScaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

        renderMenuText(canvasObject, menuName + ` <color=grey>[</color><color=white>${currentPage + 1}</color><color=grey>]</color>`, textColor, [0.11, 0, 0.175], [1, 0.1]);

        if (time > notifactionResetTime) currentNotification = "";
        renderMenuText(canvasObject, currentNotification, textColor, [0.11, 0, 0.275], [1, 0.1]);

        const disconnectButton = createObject([0.1, 0.0, 0.225], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
        disconnectButton.method("set_name").invoke(Il2Cpp.string("@Disconnect"));
        addComponent(disconnectButton, GorillaReportButton);
        getComponent(disconnectButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "Disconnect", textColor, [0.11, 0, 0.225], [1, 0.1]);

        const returnButton = createObject([0.1, -0.175, -0.225], identityQuaternion, [0.09, 0.09, 0.09], 3, buttonColor, getTransform(menu));
        returnButton.method("set_name").invoke(Il2Cpp.string("@GlobalReturn"));
        addComponent(returnButton, GorillaReportButton);
        getComponent(returnButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "<", textColor, [0.11, -0.175, -0.225], [1, 0.1]);

        {
            const pageButton = createObject([0.1, 0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));
            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, "<", textColor, [0.11, 0.2, 0], [1, 0.1]);
        }
        {
            const pageButton = createObject([0.1, -0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@NextPage"));
            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, ">", textColor, [0.11, -0.2, 0], [1, 0.1]);
        }

        let i = 0;
        const targetMods = buttons[currentCategory].slice(currentPage * 8).slice(0, 8);

        targetMods.forEach((buttonData, index) => {
            const button = createObject([0.105, 0, 0.13 - (i * 0.04)], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
            button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));
            addComponent(button, GorillaReportButton);
            getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, buttonData.buttonText, textColor, [0.11, 0, 0.13 - (i * 0.04)], [1, 0.1]);
            updateButtonColor(button, buttonData);
            i++;
        });

        getTransform(menu).method("set_localScale").invoke(
            Vector3.method("op_Multiply").invoke(
                Vector3.method("op_Multiply").invoke(
                    getTransform(menu).method("get_localScale").invoke(),
                    GTPlayer.field("<playerScale>k__BackingField").value
                ),
                menuscale
            )
        );
        recenterMenu();
    }

    function renderReference() {
        if (righthand) {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, leftHandTransform);
            referenceCollider = getComponent(reference, Collider);
            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        } else {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, rightHandTransform);
            referenceCollider = getComponent(reference, Collider);
            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
    }

    function recenterMenu() {
        const menuTransform = getTransform(menu);
        let targetPos, targetRot;
        if (righthand) {
            targetPos = rightHandTransform.method("get_position").invoke();
            targetRot = Quaternion.method("op_Multiply").invoke(rightHandTransform.method("get_rotation").invoke(), Quaternion.method("Euler").invoke(0, 0, 180));
        } else {
            targetPos = leftHandTransform.method("get_position").invoke();
            targetRot = leftHandTransform.method("get_rotation").invoke();
        }
        if (LerpMenu) {
            const menuPos = menuTransform.method("get_position").invoke();
            const distance = Vector3.method("Distance").invoke(menuPos, zeroVector);
            if (distance < 1) {
                menuTransform.method("set_position").invoke(targetPos);
                menuTransform.method("set_rotation").invoke(targetRot);
            } else {
                menuTransform.method("set_position").invoke(Vector3.method("Lerp").invoke(menuPos, targetPos, deltaTime * 15));
                menuTransform.method("set_rotation").invoke(Quaternion.method("Slerp").invoke(menuTransform.method("get_rotation").invoke(), targetRot, deltaTime * 15));
            }
        } else {
            menuTransform.method("set_position").invoke(targetPos);
            menuTransform.method("set_rotation").invoke(targetRot);
        }
    }

    function reloadMenu() {
        if (menu != null) { Object.method("Destroy", 1).invoke(menu); menu = null; }
    }

    function updateButtonColor(button, buttonData) {
        const RendererClass = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Renderer");
        const renderer = getComponent(button, RendererClass);
        if (!renderer) return;
        const material = renderer.method("get_material").invoke();
        material.method("set_color").invoke(buttonData.enabled ? buttonPressedColor : buttonColor);
    }

    function playButtonSound() {
        const sound = buttonSound;
        const NetworkRunner = SFXManager.method("get__currentRunner").invoke();
        SFXManager.method("RPC_PlaySFX").invoke(NetworkRunner, sound, 1, leftHandTransform.method("get_position").invoke(), 1.0);
    }

    // ─── Button definitions ───────────────────────────────────────────────────

    interface ButtonInfoConfig {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable?: boolean;
        toolTip?: string;
        enabled?: boolean;
    }

    class ButtonInfo {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable: boolean;
        toolTip?: string;
        enabled: boolean;

        constructor(config: ButtonInfoConfig) {
            this.buttonText = config.buttonText;
            this.method = config.method;
            this.enableMethod = config.enableMethod;
            this.disableMethod = config.disableMethod;
            this.isTogglable = config.isTogglable ?? true;
            this.toolTip = config.toolTip ?? null;
            this.enabled = config.enabled ?? false;
        }
    }

    let currentCategory = 0;
    let currentPage = 0;

    // Category indices:
    // 0 = Main
    // 1 = Hidden (internal)
    // 2 = Settings
    // 3 = Spawn Mods
    // 4 = Local Player
    // 5 = Weapon Mods
    // 6 = Movement
    // 7 = Unskidded

    const buttons: ButtonInfo[][] = [

        // ── [0] Main ──────────────────────────────────────────────────────────
        [
            new ButtonInfo({
                buttonText: "Settings",
                method: () => { currentCategory = 2; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Settings category."
            }),
            new ButtonInfo({
                buttonText: "Spawn Mods",
                method: () => { currentCategory = 3; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Spawn Mods category."
            }),
            new ButtonInfo({
                buttonText: "Local Player",
                method: () => { currentCategory = 4; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Local Player category."
            }),
            new ButtonInfo({
                buttonText: "Weapon Mods",
                method: () => { currentCategory = 5; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Weapon Mods category."
            }),
            new ButtonInfo({
                buttonText: "Movement",
                method: () => { currentCategory = 6; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Movement category."
            }),
            new ButtonInfo({
                buttonText: "Prefabs",
                method: () => { currentCategory = 7; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Prefabs category."
            }),
                new ButtonInfo({
                buttonText: "Beta Mods (NW)",
                method: () => { currentCategory = 8; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Beta Mods category."
            }),
                new ButtonInfo({
                buttonText: "Teleport Mods",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Teleport Mods category."
            }),
                new ButtonInfo({
                buttonText: "Gun Mods",
                method: () => { currentCategory = 10; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Gun Mods category."
            }),
                new ButtonInfo({
                buttonText: "Whitelist Mods",
                method: () => { currentCategory = 11; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the Whitelist Mods category."
                
            }),
],
        

        // ── [1] Hidden (internal nav) ─────────────────────────────────────────
        [
            new ButtonInfo({
                buttonText: "Disconnect",
                method: () => {
                    const networkrunner = SFXManager.method("get__currentRunner").invoke();
                    const NManagerInst = NManager.method("get_instance").invoke();
                    NManagerInst.method("OnPlayerLeft").invoke(networkrunner, networkrunner.method("get_LocalPlayer").invoke());
                },
                isTogglable: false,
                toolTip: "Disconnects you from the room."
            }),
            new ButtonInfo({
                buttonText: "PreviousPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
                    currentPage--;
                    if (currentPage < 0) currentPage = lastPage;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "NextPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
                    currentPage++;
                    currentPage %= lastPage + 1;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "GlobalReturn",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the main category."
            }),
        ],

        // ── [2] Settings ──────────────────────────────────────────────────────
        [
            new ButtonInfo({
                buttonText: "Change Item ID",
                method: () => {
                    if (rightGrab) { itemIndex--; } else { itemIndex++; }
                    itemIndex = ((itemIndex % itemIDs.length) + itemIDs.length) % itemIDs.length;
                    sendNotification("<color=grey>[</color><color=#8000ff>MENU</color><color=grey>]</color> Item: " + itemIDs[itemIndex], false);
                },
                isTogglable: false,
                toolTip: "Cycles the item ID. Hold right grip to go backwards."
            }),
            new ButtonInfo({
                buttonText: "Stash Dupe",
                enableMethod: () => { stashDupeEnabled = true; },
                disableMethod: () => { stashDupeEnabled = false; },
                isTogglable: true,
                toolTip: "Duplicates items ejected from the stash trash chute."
            }),
            new ButtonInfo({
                buttonText: "Backpack Dupe",
                enableMethod: () => { backpackDupeEnabled = true; },
                disableMethod: () => { backpackDupeEnabled = false; },
                isTogglable: true,
                toolTip: "Prevents items from being removed from backpacks."
            }),
            new ButtonInfo({
                buttonText: "Stash Allow Moves",
                enableMethod: () => { stashAllowMoves = true; },
                disableMethod: () => { stashAllowMoves = false; },
                isTogglable: true,
                toolTip: "Allows all stash machine move operations."
            }),
            new ButtonInfo({
                buttonText: "Stash QOL Fix",
                enableMethod: () => { stashQOLFix = true; },
                disableMethod: () => { stashQOLFix = false; },
                isTogglable: true,
                toolTip: "Auto-fills the stash keypad 4x on press."
            }),
            new ButtonInfo({
                buttonText: "Arena No Despawn",
                enableMethod: () => { arenaItemKillerDisabled = true; },
                disableMethod: () => { arenaItemKillerDisabled = false; },
                isTogglable: true,
                toolTip: "Prevents arena items from despawning."
            }),
        ],

        // ── [3] Spawn Mods ────────────────────────────────────────────────────
        [
            // ── ITEM SPAWNING ─────────────────────────────────────────────────
            new ButtonInfo({
                buttonText: "Spawn Items",
                method: () => {
                    const handTransform = rightHandTransform;
                    if (rightSecondary && rightGrab) {
                        try {
                            const result = spawnItemAtPos(itemIDs[itemIndex], handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke());
                            if (!result || result.handle.isNull()) {
                                sendNotification("Spawn returned null: " + itemIDs[itemIndex], false);
                            } else {
                                sendNotification("Spawned: " + itemIDs[itemIndex], false);
                            }
                        } catch (e) {
                            sendNotification("Spawn failed: " + e, false);
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Spawns the selected item at your right hand (hold right grip + B)."
            }),

            new ButtonInfo({
    buttonText: "Random Colored & Sized Item Spawner",
    enableMethod: () => { randomItemSpawnerEnabled = true; },
    disableMethod: () => { randomItemSpawnerEnabled = false; },
    method: () => {
        if (!randomItemSpawnerEnabled) return;
        if (rightSecondary && rightGrab && time > lastRandomItemTime) {
            lastRandomItemTime = time + 0.1;
            try {
                const randomItem = itemIDs[Math.floor(Math.random() * itemIDs.length)];
                const pos = rightHandTransform.method("get_position").invoke();
                const rot = rightHandTransform.method("get_rotation").invoke();
                const result = spawnItemAtPos(randomItem, pos, rot);
                if (result && !result.isNull()) {
                    const randHue = Math.floor(Math.random() * 255) - 127;
                    const randSat = Math.floor(Math.random() * 255) - 127;
                    const randScale = Math.floor(Math.random() * 255) - 128;
                    try { result.method("set_colorHue").invoke(randHue); } catch(e) {}
                    try { result.method("set_colorSaturation").invoke(randSat); } catch(e) {}
                    try { result.method("set_scaleModifier").invoke(randScale); } catch(e) {}
                    sendNotification("Spawned: " + randomItem, false);
                }
            } catch(e) {}
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + B to spawn random colored/sized items at your hand."
}),

new ButtonInfo({
    buttonText: "Random Colored & Sized Item Gun",
    enableMethod: () => { randomItemGunEnabled = true; },
    disableMethod: () => { randomItemGunEnabled = false; },
    method: () => {
        if (!randomItemGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull() || time < lastRandomItemTime) return;
        lastRandomItemTime = time + 0.1;
        try {
            const hitPoint = gunData.endPosition;
            const randomItem = itemIDs[Math.floor(Math.random() * itemIDs.length)];
            const result = spawnItemAtPos(randomItem, hitPoint, identityQuaternion);
            if (result && !result.isNull()) {
                const randHue = Math.floor(Math.random() * 255) - 127;
                const randSat = Math.floor(Math.random() * 255) - 127;
                const randScale = Math.floor(Math.random() * 255) - 128;
                try { result.method("set_colorHue").invoke(randHue); } catch(e) {}
                try { result.method("set_colorSaturation").invoke(randSat); } catch(e) {}
                try { result.method("set_scaleModifier").invoke(randScale); } catch(e) {}
                sendNotification("Spawned: " + randomItem, false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim, pull trigger to spawn random colored/sized items at laser dot."
}),
new ButtonInfo({
    buttonText: "Randomize Color And Size for All Items",
    enableMethod: () => { randomizeAllItemsEnabled = true; },
    disableMethod: () => { randomizeAllItemsEnabled = false; },
    method: () => {
        if (!randomizeAllItemsEnabled) return;
        if (frameCount % 10 !== 0) return;
        try {
            const allItems = Object.method("FindObjectsByType", 1).inflate(GBOClass).invoke(0);
            for (let i = 0; i < allItems.length; i++) {
                const item = allItems.get(i);
                if (!item || item.isNull()) continue;
                const randHue = Math.floor(Math.random() * 255) - 127;
                const randSat = Math.floor(Math.random() * 255) - 127;
                const randScale = Math.floor(Math.random() * 255) - 128;
                try { item.method("set_colorHue").invoke(randHue); } catch(e) {}
                try { item.method("set_colorSaturation").invoke(randSat); } catch(e) {}
                try { item.method("set_scaleModifier").invoke(randScale); } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Continuously randomizes the color and size of EVERY item in the game (including held items)."
}),


new ButtonInfo({
    buttonText: "Goop Fish Gun",
    enableMethod: () => { goopFishGunEnabled = true; },
    disableMethod: () => { goopFishGunEnabled = false; },
    method: () => {
        if (!goopFishGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull() || time < goopFishDelay) return;
        goopFishDelay = time + 0.01;
        try {
            const hitPoint = gunData.endPosition;
            const result = spawnItemAtPos("item_goopfish", hitPoint, identityQuaternion);
            if (result && !result.isNull()) {
                const rb = result.method("GetComponent", 1).inflate(Rigidbody).invoke();
                if (rb && !rb.isNull()) {
                    const forward = rightHandTransform.method("get_forward").invoke();
                    const velocity = Vector3.method("op_Multiply", 2).invoke(forward, 15.0);
                    rb.method("set_velocity").invoke(velocity);
                }
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim, pull trigger to spawn a goop fish at the laser dot."
}),

new ButtonInfo({
    buttonText: "Spawn Gun",
    enableMethod: () => { spawnGunEnabled = true; mobGunEnabled = false; prefabGunEnabled = false; },
    disableMethod: () => { spawnGunEnabled = false; },
    method: () => {
        if (!spawnGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull() || time < lastGunTime) return;
        lastGunTime = time + 0.15;
        try {
            const hitPoint = gunData.endPosition;
            const result = spawnItemAtPos(itemIDs[itemIndex], hitPoint, identityQuaternion);
            if (!result || result.handle.isNull()) {
                sendNotification("Spawn failed: " + itemIDs[itemIndex], false);
            } else {
                sendNotification("Spawned: " + itemIDs[itemIndex], false);
            }
        } catch(e) {
            sendNotification("Spawn gun error: " + e, false);
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim laser, pull trigger to spawn selected item at laser dot."
}),

            new ButtonInfo({
                buttonText: "Change Item ID +",
                method: () => {
                    itemIndex++;
                    itemIndex = ((itemIndex % itemIDs.length) + itemIDs.length) % itemIDs.length;
                    sendNotification("<color=grey>[</color><color=#8000ff>ITEM</color><color=grey>]</color> " + itemIDs[itemIndex], false);
                },
                isTogglable: false,
                toolTip: "Go forward through the item list."
            }),
            new ButtonInfo({
                buttonText: "Change Item ID -",
                method: () => {
                    itemIndex--;
                    itemIndex = ((itemIndex % itemIDs.length) + itemIDs.length) % itemIDs.length;
                    sendNotification("<color=grey>[</color><color=#8000ff>ITEM</color><color=grey>]</color> " + itemIDs[itemIndex], false);
                },
                isTogglable: false,
                toolTip: "Go backward through the item list."
            }),

            // ── MOB SPAWNING ──────────────────────────────────────────────────
new ButtonInfo({
    buttonText: "Spawn Mob at Hand",
    enableMethod: () => { spawnMobEnabled = true; },
    disableMethod: () => { spawnMobEnabled = false; },
    method: () => {
        if (!spawnMobEnabled) return;
        if (rightSecondary && rightGrab && time > mobSpawnDelay) {
            mobSpawnDelay = time + 0.3;
            try {
                const mob = mobIDs[mobIndex];
                const pos = rightHandTransform.method("get_position").invoke();
                const rot = rightHandTransform.method("get_rotation").invoke();
                PrefabGen.method("SpawnMobAsync", 6).invoke(
                    mob.id,
                    pos,
                    rot,
                    NULL,
                    NULL,
                    Il2Cpp.string("menu")
                );
                sendNotification("Spawning mob: " + mob.name + " (id=" + mob.id + ")", false);
            } catch(e) {
                sendNotification("Mob spawn failed: " + e, false);
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + B to spawn the selected mob at your right hand."
}),
new ButtonInfo({
    buttonText: "Mob +",
    method: () => {
        mobIndex++;
        mobIndex = ((mobIndex % mobIDs.length) + mobIDs.length) % mobIDs.length;
        sendNotification("Mob: " + mobIDs[mobIndex].name + " (id=" + mobIDs[mobIndex].id + ")", false);
        reloadMenu();
    },
    isTogglable: false,
    toolTip: "Next mob in the list."
}),
new ButtonInfo({
    buttonText: "Mob -",
    method: () => {
        mobIndex--;
        mobIndex = ((mobIndex % mobIDs.length) + mobIDs.length) % mobIDs.length;
        sendNotification("Mob: " + mobIDs[mobIndex].name + " (id=" + mobIDs[mobIndex].id + ")", false);
        reloadMenu();
    },
    isTogglable: false,
    toolTip: "Previous mob in the list."
}),
new ButtonInfo({
    buttonText: "Spawn Mob Gun",
    enableMethod: () => { spawnMobGunEnabled = true; spawnMobEnabled = false; },
    disableMethod: () => { spawnMobGunEnabled = false; },
    method: () => {
        if (!spawnMobGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull() || time > mobSpawnDelay) return;
        mobSpawnDelay = time + 0.3;
        try {
            const hitPoint = gunData.endPosition;
            const mob = mobIDs[mobIndex];
            PrefabGen.method("SpawnMobAsync", 6).invoke(
                mob.id,
                hitPoint,
                identityQuaternion,
                NULL,
                NULL,
                Il2Cpp.string("menu")
            );
            sendNotification("Spawning mob: " + mob.name + " at laser dot", false);
        } catch(e) {
            sendNotification("Mob gun failed: " + e, false);
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim, pull trigger to spawn selected mob at laser dot."
}),

            new ButtonInfo({
                buttonText: "Change Mob ID +",
                method: () => {
                    mobIndex++;
                    mobIndex = ((mobIndex % mobIDs.length) + mobIDs.length) % mobIDs.length;
                    sendNotification("<color=grey>[</color><color=#ff4444>MOB</color><color=grey>]</color> " + mobIDs[mobIndex], false);
                },
                isTogglable: false,
                toolTip: "Go forward through the mob list."
            }),
            new ButtonInfo({
                buttonText: "Change Mob ID -",
                method: () => {
                    mobIndex--;
                    mobIndex = ((mobIndex % mobIDs.length) + mobIDs.length) % mobIDs.length;
                    sendNotification("<color=grey>[</color><color=#ff4444>MOB</color><color=grey>]</color> " + mobIDs[mobIndex], false);
                },
                isTogglable: false,
                toolTip: "Go backward through the mob list."
            }),
new ButtonInfo({
    buttonText: "Rocket Fist",
    enableMethod: () => { rocketFistEnabled = true; boomspearFistEnabled = false; eggFistEnabled = false; dogFistEnabled = false; },
    disableMethod: () => { rocketFistEnabled = false; },
    method: () => {
        if (!rocketFistEnabled) return;
        const rightFist = rightGrab && !rightTrigger;
        if (!rightFist) return;
        if (time < lastFistTime) return;
        lastFistTime = time + 0.1;
        
        const forward = rightHandTransform.method("get_forward").invoke();
        const spawnPos = Vector3.method("op_Addition").invoke(
            rightHandTransform.method("get_position").invoke(),
            Vector3.method("op_Multiply", 2).invoke(forward, 0.85)
        );
        const rocket = spawnNetworkPrefab("RPGRocket", spawnPos, rightHandTransform.method("get_rotation").invoke());
        if (rocket && !rocket.isNull()) {
            const rb = rocket.method("GetComponent", 1).inflate(Rigidbody).invoke();
            if (rb && !rb.isNull()) {
                rb.method("set_velocity").invoke(Vector3.method("op_Multiply", 2).invoke(forward, 35.0));
            }
        }
    },
    isTogglable: true,
    toolTip: "Make a fist with right hand to launch a rocket."
}),

new ButtonInfo({
    buttonText: "Boomspear Fist",
    enableMethod: () => { boomspearFistEnabled = true; rocketFistEnabled = false; eggFistEnabled = false; dogFistEnabled = false; },
    disableMethod: () => { boomspearFistEnabled = false; },
    method: () => {
        if (!boomspearFistEnabled) return;
        const leftFist = leftGrab && !leftTrigger;
        if (!leftFist) return;
        if (time < lastFistTime) return;
        lastFistTime = time + 0.1;
        
        const forward = leftHandTransform.method("get_forward").invoke();
        const spawnPos = Vector3.method("op_Addition").invoke(
            leftHandTransform.method("get_position").invoke(),
            Vector3.method("op_Multiply", 2).invoke(forward, 0.85)
        );
        const boomspear = spawnNetworkPrefab("RPGRocketSpear", spawnPos, leftHandTransform.method("get_rotation").invoke());
        if (boomspear && !boomspear.isNull()) {
            const rb = boomspear.method("GetComponent", 1).inflate(Rigidbody).invoke();
            if (rb && !rb.isNull()) {
                rb.method("set_velocity").invoke(Vector3.method("op_Multiply", 2).invoke(forward, 35.0));
            }
        }
    },
    isTogglable: true,
    toolTip: "Make a fist with left hand to launch a boomspear."
}),

new ButtonInfo({
    buttonText: "Egg Fist",
    enableMethod: () => { eggFistEnabled = true; rocketFistEnabled = false; boomspearFistEnabled = false; dogFistEnabled = false; },
    disableMethod: () => { eggFistEnabled = false; },
    method: () => {
        if (!eggFistEnabled) return;
        const bothFists = rightGrab && !rightTrigger && leftGrab && !leftTrigger;
        if (!bothFists) return;
        if (time < lastFistTime) return;
        lastFistTime = time + 0.1;
        
        const forward = rightHandTransform.method("get_forward").invoke();
        const spawnPos = Vector3.method("op_Addition").invoke(
            rightHandTransform.method("get_position").invoke(),
            Vector3.method("op_Multiply", 2).invoke(forward, 0.85)
        );
        const egg = spawnNetworkPrefab("RPGRocketEgg", spawnPos, rightHandTransform.method("get_rotation").invoke());
        if (egg && !egg.isNull()) {
            const rb = egg.method("GetComponent", 1).inflate(Rigidbody).invoke();
            if (rb && !rb.isNull()) {
                rb.method("set_velocity").invoke(Vector3.method("op_Multiply", 2).invoke(forward, 40.0));
            }
        }
    },
    isTogglable: true,
    toolTip: "Make a fist with BOTH hands to launch an explosive egg."
}),

new ButtonInfo({
    buttonText: "Robot Dog RPG Fist",
    enableMethod: () => { dogFistEnabled = true; rocketFistEnabled = false; boomspearFistEnabled = false; eggFistEnabled = false; },
    disableMethod: () => { dogFistEnabled = false; },
    method: () => {
        if (!dogFistEnabled) return;
        const rightFist = rightGrab && !rightTrigger;
        if (!rightFist) return;
        if (time < lastFistTime) return;
        lastFistTime = time + 0.1;
        
        const forward = rightHandTransform.method("get_forward").invoke();
        const spawnPos = Vector3.method("op_Addition").invoke(
            rightHandTransform.method("get_position").invoke(),
            Vector3.method("op_Multiply", 2).invoke(forward, 0.85)
        );
        const dog = spawnNetworkPrefab("RobotDogRPG", spawnPos, rightHandTransform.method("get_rotation").invoke());
        if (dog && !dog.isNull()) {
            const rb = dog.method("GetComponent", 1).inflate(Rigidbody).invoke();
            if (rb && !rb.isNull()) {
                rb.method("set_velocity").invoke(Vector3.method("op_Multiply", 2).invoke(forward, 30.0));
            }
        }
    },
    isTogglable: true,
    toolTip: "Make a fist with right hand to launch a Robot Dog RPG."
}),
],
        

// ── [4] Local Player ──────────────────────────────────────────────────
[
    new ButtonInfo({
        buttonText: "Put Item Anywhere",
        enableMethod: () => { allowPutGBO = true; },
        disableMethod: () => { allowPutGBO = false; },
        isTogglable: true,
        toolTip: "Allows attaching items to back/hip anywhere."
    }),

    new ButtonInfo({
    buttonText: "Log My Position",
    method: () => {
        try {
            const pos = getTransform(GTPlayer).method("get_position").invoke();
            const x = pos.field("x").value.toFixed(2);
            const y = pos.field("y").value.toFixed(2);
            const z = pos.field("z").value.toFixed(2);
            const posText = `X: ${x}, Y: ${y}, Z: ${z}`;
            sendNotification(`Position: ${posText}`, false, 5);
            console.log(`[POSITION] ${posText}`);
        } catch(e) {
            sendNotification("Failed to get position", false);
        }
    },
    isTogglable: false,
    toolTip: "Logs your current position as a notification and to console."
}),

    new ButtonInfo({
    buttonText: "Teleport All to Me",
    method: () => {
        try {
            const myPos = getTransform(GTPlayer).method("get_position").invoke();
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let count = 0;
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (p && !p.isNull() && !playerIsLocal(p)) {
                    p.method("RPC_Teleport").invoke(myPos);
                    count++;
                }
            }
            sendNotification("Teleported " + count + " players to you!", false);
        } catch(e) {
            sendNotification("Teleport All failed: " + e, false);
        }
    },
    isTogglable: false,
    toolTip: "Teleports every other player directly to your location."
}),
    new ButtonInfo({
        buttonText: "Dev Mode",
        enableMethod: () => {
            try {
                const App = AssemblyCSharp.class("AnimalCompany.App");
                const userState = App.method("get_state").invoke().method("get_user").invoke();
                const prim = userState.method("get_isDeveloper").invoke();
                prim.field("_value").value = true;
            } catch (e) { }
            try {
                const PlayerWatch = AssemblyCSharp.class("AnimalCompany.PlayerWatch");
                const allWatches = PlayerWatch.field("_allWatches").value;
                const enumerator = allWatches.method("GetEnumerator").invoke();
                while (enumerator.method("MoveNext").invoke()) {
                    const watch = enumerator.method("get_Current").invoke();
                    if (watch.method("get_IsMine").invoke()) {
                        const dv = watch.field("_devMenuView").value;
                        if (dv && !dv.isNull()) {
                            dv.method("get_gameObject").invoke().method("SetActive").invoke(true);
                        }
                        break;
                    }
                }
            } catch (e) { }
        },
        disableMethod: () => {
            try {
                const App = AssemblyCSharp.class("AnimalCompany.App");
                const userState = App.method("get_state").invoke().method("get_user").invoke();
                userState.method("get_isDeveloper").invoke().field("_value").value = false;
            } catch (e) { }
            try {
                const PlayerWatch = AssemblyCSharp.class("AnimalCompany.PlayerWatch");
                const allWatches = PlayerWatch.field("_allWatches").value;
                const enumerator = allWatches.method("GetEnumerator").invoke();
                while (enumerator.method("MoveNext").invoke()) {
                    const watch = enumerator.method("get_Current").invoke();
                    if (watch.method("get_IsMine").invoke()) {
                        const dv = watch.field("_devMenuView").value;
                        if (dv && !dv.isNull()) {
                            dv.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        break;
                    }
                }
            } catch (e) { }
        },
        isTogglable: true,
        toolTip: "Enables developer mode and shows the dev watch menu."
    }),
new ButtonInfo({
    buttonText: "Set Name Believe On Top",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) { sendNotification("Not in a room", false); return; }
            // set_displayName is a networked property on NetPlayer (StatePrimitive<String>)
            try {
                player.method("set_displayName").invoke(Il2Cpp.string("Believe On Top"));
                sendNotification("Believe On Top", false);
            } catch(_) {
                // Fallback: write to the backing field directly
                try {
                    player.field("_displayName").value = Il2Cpp.string("Believe On Top");
                    sendNotification("Name set (field): Believe On Top", false);
                } catch(e2) {
                    sendNotification("Set name failed: " + e2, false);
                }
            }
        } catch(e) { sendNotification("Set Name: " + e, false); }
    },
    isTogglable: false,
    toolTip: "Sets your display name to Believe On Top via NetPlayer.set_displayName."
}),

new ButtonInfo({
    buttonText: "Set Name Moony",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) { sendNotification("Not in a room", false); return; }
            // set_displayName is a networked property on NetPlayer (StatePrimitive<String>)
            try {
                player.method("set_displayName").invoke(Il2Cpp.string("Moony"));
                sendNotification("Moony", false);
            } catch(_) {
                // Fallback: write to the backing field directly
                try {
                    player.field("_displayName").value = Il2Cpp.string("Moony2HP");
                    sendNotification("Name set (field): Moony", false);
                } catch(e2) {
                    sendNotification("Set name failed: Moony " + e2, false);
                }
            }
        } catch(e) { sendNotification("Set Name: Moony" + e, false); }
    },
    isTogglable: false,
    toolTip: "Sets your display name to Moony via NetPlayer.set_displayName."
}),

new ButtonInfo({
    buttonText: "Set Name <anon>",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) { sendNotification("Not in a room", false); return; }
            // set_displayName is a networked property on NetPlayer (StatePrimitive<String>)
            try {
                player.method("set_displayName").invoke(Il2Cpp.string("<anon>"));
                sendNotification("<anon>", false);
            } catch(_) {
                // Fallback: write to the backing field directly
                try {
                    player.field("_displayName").value = Il2Cpp.string("<anon>");
                    sendNotification("Name set (field): <anon>", false);
                } catch(e2) {
                    sendNotification("Set name failed: <anon> " + e2, false);
                }
            }
        } catch(e) { sendNotification("Set Name: <anon>" + e, false); }
    },
    isTogglable: false,
    toolTip: "Sets your display name to <anon> via NetPlayer.set_displayName."
}),

new ButtonInfo({
    buttonText: "Set Name Moony2HP",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) { sendNotification("Not in a room", false); return; }
            // set_displayName is a networked property on NetPlayer (StatePrimitive<String>)
            try {
                player.method("set_displayName").invoke(Il2Cpp.string("Moony2HP"));
                sendNotification("Moony2HP", false);
            } catch(_) {
                // Fallback: write to the backing field directly
                try {
                    player.field("_displayName").value = Il2Cpp.string("Moony2HP");
                    sendNotification("Name set (field): Moony2HP", false);
                } catch(e2) {
                    sendNotification("Set name failed: Moony " + e2, false);
                }
            }
        } catch(e) { sendNotification("Set Name: Moony" + e, false); }
    },
    isTogglable: false,
    toolTip: "Sets your display name to Moony2HP via NetPlayer.set_displayName."
}),
new ButtonInfo({
    buttonText: "Set Name M4",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) { sendNotification("Not in a room", false); return; }
            // set_displayName is a networked property on NetPlayer (StatePrimitive<String>)
            try {
                player.method("set_displayName").invoke(Il2Cpp.string("M4"));
                sendNotification("M4", false);
            } catch(_) {
                // Fallback: write to the backing field directly
                try {
                    player.field("_displayName").value = Il2Cpp.string("M4");
                    sendNotification("Name set (field): M4", false);
                } catch(e2) {
                    sendNotification("Set name failed: M4 " + e2, false);
                }
            }
        } catch(e) { sendNotification("Set Name: M4" + e, false); }
    },
    isTogglable: false,
    toolTip: "Sets your display name to M4 via NetPlayer.set_displayName."
}),

new ButtonInfo({
    buttonText: "Set Name Coda",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) { sendNotification("Not in a room", false); return; }
            // set_displayName is a networked property on NetPlayer (StatePrimitive<String>)
            try {
                player.method("set_displayName").invoke(Il2Cpp.string("Coda"));
                sendNotification("Coda <color=yellow>OWNER", false);
            } catch(_) {
                // Fallback: write to the backing field directly
                try {
                    player.field("_displayName").value = Il2Cpp.string("Coda <color=yellow>OWNER");
                    sendNotification("Name set (field): Coda", false);
                } catch(e2) {
                    sendNotification("Set name failed: Coda " + e2, false);
                }
            }
        } catch(e) { sendNotification("Set Name: Coda" + e, false); }
    },
    isTogglable: false,
    toolTip: "Sets your display name to Coda via NetPlayer.set_displayName."
}),
],
        // ── [5] Weapon Mods ───────────────────────────────────────────────────
        [
            new ButtonInfo({
                buttonText: "Inf Ammo Jetpack",
                enableMethod: () => { infAmmoJetpack = true; },
                disableMethod: () => { infAmmoJetpack = false; },
                isTogglable: true,
                toolTip: "Infinite jetpack uses."
            }),
            new ButtonInfo({
                buttonText: "Inf Ammo Flare Gun",
                enableMethod: () => { infAmmoFlare = true; },
                disableMethod: () => { infAmmoFlare = false; },
                isTogglable: true,
                toolTip: "Infinite flare gun ammo."
            }),
            new ButtonInfo({
                buttonText: "Inf Ammo Zipline",
                enableMethod: () => { infAmmoZipline = true; },
                disableMethod: () => { infAmmoZipline = false; },
                isTogglable: true,
                toolTip: "Infinite zipline gun ammo."
            }),
            new ButtonInfo({
                buttonText: "Inf Ammo Revolver",
                enableMethod: () => { infAmmoRevolver = true; },
                disableMethod: () => { infAmmoRevolver = false; },
                isTogglable: true,
                toolTip: "Infinite revolver ammo + always cocked."
            }),
            new ButtonInfo({
                buttonText: "Inf Ammo Arena Gun",
                enableMethod: () => { infAmmoArena = true; },
                disableMethod: () => { infAmmoArena = false; },
                isTogglable: true,
                toolTip: "Infinite arena pistol/shotgun ammo."
            }),
            new ButtonInfo({
                buttonText: "Inf Ammo Shotgun",
                enableMethod: () => { infAmmoShotgun = true; },
                disableMethod: () => { infAmmoShotgun = false; },
                isTogglable: true,
                toolTip: "Infinite shotgun ammo."
            }),
            new ButtonInfo({
                buttonText: "Inf Ammo RPG",
                enableMethod: () => { infAmmoRPG = true; },
                disableMethod: () => { infAmmoRPG = false; },
                isTogglable: true,
                toolTip: "Infinite RPG ammo."
            }),
                new ButtonInfo({
        buttonText: "No Weapon Cooldown",
        enableMethod: () => {
            // Hook Shotgun cooldown
            try {
                const shotgunCanShoot = AssemblyCSharp.class("AnimalCompany.Shotgun").method("get_canShoot");
                shotgunCanShoot.implementation = function () {
                    return true;
                };
            } catch(e) {}
            
            // Hook Arena guns cooldown
            try {
                const arenaCanShoot = AssemblyCSharp.class("AnimalCompany.AutoReloadGun").method("get_canShoot");
                arenaCanShoot.implementation = function () {
                    return true;
                };
            } catch(e) {}
            
            // Hook Revolver cooldown
            try {
                const revolverCanShoot = AssemblyCSharp.class("AnimalCompany.Revolver").method("get_canShoot");
                revolverCanShoot.implementation = function () {
                    return true;
                };
            } catch(e) {}
            
            sendNotification("No Weapon Cooldown ON", false);
        },
        disableMethod: () => {
            try {
                const shotgunCanShoot = AssemblyCSharp.class("AnimalCompany.Shotgun").method("get_canShoot");
                shotgunCanShoot.implementation = null;
            } catch(e) {}
            
            try {
                const arenaCanShoot = AssemblyCSharp.class("AnimalCompany.AutoReloadGun").method("get_canShoot");
                arenaCanShoot.implementation = null;
            } catch(e) {}
            
            try {
                const revolverCanShoot = AssemblyCSharp.class("AnimalCompany.Revolver").method("get_canShoot");
                revolverCanShoot.implementation = null;
            } catch(e) {}
            
            sendNotification("No Weapon Cooldown OFF", false);
        },
        isTogglable: true,
        toolTip: "Removes firing delay on shotguns, arena guns, and revolvers."
    }),
        ],

        // ── [6] Movement ──────────────────────────────────────────────────────
        [
new ButtonInfo({
    buttonText: "noclip (click B)",
    enableMethod: () => {
        noclipEnabled = true;
        try {
            const rb = playerRigidBody;
            rb.method("set_detectCollisions").invoke(false);
            rb.method("set_useGravity").invoke(false);
            sendNotification("Noclip ON - Press B to toggle", false);
        } catch(e) {}
    },
    disableMethod: () => {
        noclipEnabled = false;
        try {
            const rb = playerRigidBody;
            rb.method("set_detectCollisions").invoke(true);
            rb.method("set_useGravity").invoke(true);
            sendNotification("Noclip OFF", false);
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "When ON, press the B button on your controller to pass through walls."
}),
new ButtonInfo({
    buttonText: "Fly",
    method: () => {
        const rightFist = rightGrab && rightTrigger;
        const leftFist  = leftGrab && leftTrigger;
        if (!rightFist && !leftFist) {
            smoothVec3(fistFlyVelocity, [0, 0, 0], 0.2);
            return;
        }
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.handle.isNull()) return;

            let desiredX = 0;
            let desiredY = 0;
            let desiredZ = 0;
            
            if (rightFist) {
                const rightForward = readVec3Components(rightHandTransform.method("get_forward").invoke());
                desiredX += rightForward[0];
                desiredY += rightForward[1];
                desiredZ += rightForward[2];
            }
            if (leftFist) {
                const leftForward = readVec3Components(leftHandTransform.method("get_forward").invoke());
                desiredX += leftForward[0];
                desiredY += leftForward[1];
                desiredZ += leftForward[2];
            }
            
            const desiredMag = Math.sqrt((desiredX * desiredX) + (desiredY * desiredY) + (desiredZ * desiredZ));
            if (desiredMag < 0.01) return;
            
            const speed = 0.32;
            const desired: [number, number, number] = [
                (desiredX / desiredMag) * speed,
                (desiredY / desiredMag) * speed,
                (desiredZ / desiredMag) * speed
            ];
            
            const smoothed = smoothVec3(fistFlyVelocity, desired, 0.16);
            selfRPC(() => player.method("RPC_AddForce").invoke(smoothed));
        } catch(e) { console.error("Fly:", e); }
    },
    isTogglable: true,
    toolTip: "Make a fist to fly where you point with slower smoother force."
}),

new ButtonInfo({
    buttonText: "change fly speed",
    method: () => {
        flySpeedIndex = (flySpeedIndex + 1) % flySpeeds.length;
        const speedNames = ["Slow", "Medium", "Fast", "Fastest"];
        sendNotification("Fly Speed: " + speedNames[flySpeedIndex], false);
        reloadMenu();
    },
    isTogglable: false,
    toolTip: "Switch between 10, 25, 60, and 150 speed."
}),

new ButtonInfo({
    buttonText: "Long Arms",
    enableMethod: () => {
        longArmsLevel = 1;
        getTransform(GTPlayer).method("set_localScale").invoke([1.25, 1.25, 1.25]);
        sendNotification("Long Arms ON", false);
    },
    disableMethod: () => {
        longArmsLevel = 0;
        getTransform(GTPlayer).method("set_localScale").invoke([1, 1, 1]);
        sendNotification("Long Arms OFF", false);
    },
    isTogglable: true,
    toolTip: "Gives you longer arms."
}),

new ButtonInfo({
    buttonText: "platforms",
    enableMethod: () => {
        platformsEnabled = true;
        leftPlatform = null;
        rightPlatform = null;
        sendNotification("Platforms ON - Hold grip to spawn platforms", false);
    },
    disableMethod: () => {
        platformsEnabled = false;
        if (leftPlatform) { Destroy(leftPlatform); leftPlatform = null; }
        if (rightPlatform) { Destroy(rightPlatform); rightPlatform = null; }
        sendNotification("Platforms OFF", false);
    },
    method: () => {
        if (!platformsEnabled) return;
        if (rightGrab) {
            if (rightPlatform == null) {
                rightPlatform = GameObject.method("CreatePrimitive").invoke(3);
                const rend = getComponent(rightPlatform, Renderer);
                const mat = rend.method("get_material").invoke();
                mat.method("set_shader").invoke(UberShader);
                mat.method("set_color").invoke([0.8, 0.2, 0.2, 0.9]);
                const rb = addComponent(rightPlatform, Rigidbody);
                rb.method("set_isKinematic").invoke(true);
                const col = getComponent(rightPlatform, Collider);
                col.method("set_isTrigger").invoke(false);
            }
            const handPos = rightHandTransform.method("get_position").invoke();
            const downOffset = Vector3.method("op_Multiply").invoke(Vector3.field("upVector").value, -0.1);
            const platPos = Vector3.method("op_Addition").invoke(handPos, downOffset);
            getTransform(rightPlatform).method("set_position").invoke(platPos);
            getTransform(rightPlatform).method("set_localScale").invoke([0.4, 0.05, 0.4]);
            rightPlatform.method("SetActive").invoke(true);
        } else {
            if (rightPlatform != null) {
                rightPlatform.method("SetActive").invoke(false);
            }
        }
        if (leftGrab) {
            if (leftPlatform == null) {
                leftPlatform = GameObject.method("CreatePrimitive").invoke(3);
                const rend = getComponent(leftPlatform, Renderer);
                const mat = rend.method("get_material").invoke();
                mat.method("set_shader").invoke(UberShader);
                mat.method("set_color").invoke([0.8, 0.2, 0.2, 0.9]);
                const rb = addComponent(leftPlatform, Rigidbody);
                rb.method("set_isKinematic").invoke(true);
                const col = getComponent(leftPlatform, Collider);
                col.method("set_isTrigger").invoke(false);
            }
            const handPos = leftHandTransform.method("get_position").invoke();
            const downOffset = Vector3.method("op_Multiply").invoke(Vector3.field("upVector").value, -0.1);
            const platPos = Vector3.method("op_Addition").invoke(handPos, downOffset);
            getTransform(leftPlatform).method("set_position").invoke(platPos);
            getTransform(leftPlatform).method("set_localScale").invoke([0.4, 0.05, 0.4]);
            leftPlatform.method("SetActive").invoke(true);
        } else {
            if (leftPlatform != null) {
                leftPlatform.method("SetActive").invoke(false);
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold Grip to spawn a platform under your hand. Rotate your hand to tilt the platform."
}),
        ],

        // ── [7] Prefabs :3 ──────────────────────────────────────────────────
        [
        new ButtonInfo({
    buttonText: "Spawn Selected Prefab at Hand",
    method: () => {
        const pos = rightHandTransform.method("get_position").invoke();
        const rot = rightHandTransform.method("get_rotation").invoke();
        const result = spawnNetworkPrefab(prefabList[prefabIndex], pos, rot);
        if (result && !result.isNull()) {
            sendNotification("Spawned: " + prefabList[prefabIndex], false);
        } else {
            sendNotification("Failed to spawn! Join a lobby first.", false);
        }
    },
    isTogglable: false,
    toolTip: "Spawns the selected prefab at your right hand."
}),

new ButtonInfo({
    buttonText: "Spawn InflatedBalloon",
    enableMethod: () => { spawnBalloonEnabled = true; },
    disableMethod: () => { spawnBalloonEnabled = false; },
    method: () => {
        if (!spawnBalloonEnabled) return;
        if (rightSecondary && rightGrab && time > spawnDelay) {
            spawnDelay = time + 0.08;
            try {
                const pos = rightHandTransform.method("get_position").invoke();
                const rot = rightHandTransform.method("get_rotation").invoke();
                const result = spawnNetworkPrefab("InflatedBalloon", pos, rot);
                if (result && !result.isNull()) {
                    sendNotification("Spawned InflatedBalloon", false);
                }
            } catch(e) {}
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + B to rapidly spawn InflatedBalloon prefabs."
}),

new ButtonInfo({
    buttonText: "Spawn InflatedHeartBalloon",
    enableMethod: () => { spawnHeartBalloonEnabled = true; },
    disableMethod: () => { spawnHeartBalloonEnabled = false; },
    method: () => {
        if (!spawnHeartBalloonEnabled) return;
        if (rightSecondary && rightGrab && time > spawnDelay) {
            spawnDelay = time + 0.08;
            try {
                const pos = rightHandTransform.method("get_position").invoke();
                const rot = rightHandTransform.method("get_rotation").invoke();
                const result = spawnNetworkPrefab("InflatedHeartBalloon", pos, rot);
                if (result && !result.isNull()) {
                    sendNotification("Spawned InflatedHeartBalloon", false);
                }
            } catch(e) {}
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + B to rapidly spawn InflatedHeartBalloon prefabs."
}),

new ButtonInfo({
    buttonText: "Trap Player",
    enableMethod: () => { trapGunEnabled = true; },
    disableMethod: () => { trapGunEnabled = false; },
    method: () => {
        if (!trapGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const x = hitPoint.field("x").value as number;
            const y = hitPoint.field("y").value as number;
            const z = hitPoint.field("z").value as number;
            
            const angles = [0, 90, 180, 270];
            const offsets = [
                { x: 1.2, z: 0 },
                { x: -1.2, z: 0 },
                { x: 0, z: 1.2 },
                { x: 0, z: -1.2 }
            ];
            
            for (let i = 0; i < 4; i++) {
                const spawnX = x + offsets[i].x;
                const spawnZ = z + offsets[i].z;
                const spawnY = y;
                
                const machine = spawnNetworkPrefab("ItemSellingMachineController", [spawnX, spawnY, spawnZ], identityQuaternion);
                
                if (machine && !machine.isNull()) {
                    const tf = getTransform(machine);
                    const rotation = Quaternion.method("Euler").invoke(0, angles[i], 0);
                    tf.method("set_rotation").invoke(rotation);
                    
                    requestStateAuthoritySafe(machine);
                }
            }
            
            sendNotification("Player trapped with 4 selling machines!", false);
        } catch(e) {
            sendNotification("Trap error: " + e, false);
        }
    },
    isTogglable: true,
    toolTip: "Shoot anywhere to spawn 4 selling machines in a plus shape around the hit point."
}),

new ButtonInfo({
    buttonText: "Prefab Gun",
    enableMethod: () => { prefabGunEnabled = true; spawnGunEnabled = false; },
    disableMethod: () => { prefabGunEnabled = false; },
    method: () => {
        if (!prefabGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        try {
            const hitPoint = gunData.endPosition;
            const prefabName = prefabList[prefabIndex];
            const result = spawnNetworkPrefab(prefabName, hitPoint, identityQuaternion);
            if (!result || result.isNull()) {
                sendNotification("Prefab spawn failed: " + prefabName, false);
            } else {
                sendNotification("Spawned prefab: " + prefabName, false);
            }
        } catch(e) {
            sendNotification("Prefab gun error: " + e, false);
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim, pull trigger to spawn selected prefab at laser dot."
}),
new ButtonInfo({
    buttonText: "Prefab +",
    method: () => {
        prefabIndex++;
        prefabIndex = ((prefabIndex % prefabList.length) + prefabList.length) % prefabList.length;
        sendNotification("Selected: " + prefabList[prefabIndex], false);
        reloadMenu();
    },
    isTogglable: false,
    toolTip: "Next prefab."
}),
new ButtonInfo({
    buttonText: "Prefab -",
    method: () => {
        prefabIndex--;
        prefabIndex = ((prefabIndex % prefabList.length) + prefabList.length) % prefabList.length;
        sendNotification("Selected: " + prefabList[prefabIndex], false);
        reloadMenu();
    },
    isTogglable: false,
    toolTip: "Previous prefab."
}), 
new ButtonInfo({
    buttonText: "Dyson Sphere Christmas Boxes",
    enableMethod: () => {
        if (dysonSphereEnabled) return;
        dysonSphereEnabled = true;
        dysonSphereRingAngles = [0, 0];
        dysonSphereRingTilt = 0;
        dysonSphereTiltDirection = 1;
        
        for (let ring = 0; ring < 2; ring++) {
            const ringObjects = [];
            const ringRadius = ring === 0 ? 3.5 : 5.0;
            const ringCount = ring === 0 ? 12 : 18;
            
            for (let i = 0; i < ringCount; i++) {
                const box = spawnNetworkPrefab("ChristmasBox", [0, 0, 0], identityQuaternion);
                if (box && !box.isNull()) {
                    ringObjects.push(box);
                }
            }
            dysonSphereRings[ring] = ringObjects;
        }
        
        sendNotification("Dyson Sphere Christmas Boxes Spawned!", false);
    },
    disableMethod: () => {
        dysonSphereEnabled = false;
        for (let ring = 0; ring < dysonSphereRings.length; ring++) {
            for (let i = 0; i < dysonSphereRings[ring].length; i++) {
                const obj = dysonSphereRings[ring][i];
                if (obj && !obj.isNull()) {
                    try {
                        const runner = obj.method("get_Runner").invoke();
                        if (runner && !runner.isNull()) {
                            runner.method("Despawn").invoke(obj);
                        }
                    } catch(e) {}
                }
            }
        }
        dysonSphereRings = [[], []];
        sendNotification("Dyson Sphere Removed", false);
    },
    method: () => {
        if (!dysonSphereEnabled) return;
        
        const center = getTransform(headCollider).method("get_position").invoke();
        const speed = 2.5;  
        const tiltSpeed = 0.8;
        
        dysonSphereRingAngles[0] += speed * deltaTime;
        dysonSphereRingAngles[1] += (speed * 0.8) * deltaTime;
        
        dysonSphereRingTilt += tiltSpeed * deltaTime * dysonSphereTiltDirection;
        if (dysonSphereRingTilt >= Math.PI) {
            dysonSphereRingTilt = Math.PI;
            dysonSphereTiltDirection = -1;
        } else if (dysonSphereRingTilt <= 0) {
            dysonSphereRingTilt = 0;
            dysonSphereTiltDirection = 1;
        }
        
        const tilt = Math.sin(dysonSphereRingTilt);
        
        for (let ring = 0; ring < dysonSphereRings.length; ring++) {
            const ringObjects = dysonSphereRings[ring];
            const ringRadius = ring === 0 ? 3.5 : 5.0;
            const ringCount = ringObjects.length;
            const ringAngle = dysonSphereRingAngles[ring];
            
            for (let i = 0; i < ringCount; i++) {
                const obj = ringObjects[i];
                if (!obj || obj.isNull()) continue;
                
                const angleOffset = (Math.PI * 2 / ringCount) * i;
                const angle = ringAngle + angleOffset;
                
                let x, y, z;
                
                if (ring === 0) {
                    x = center.field("x").value + Math.cos(angle) * ringRadius;
                    z = center.field("z").value + Math.sin(angle) * ringRadius;
                    y = center.field("y").value + Math.sin(angle * 2) * 0.5 + (tilt * 1.5);
                } else {
                    const verticalMix = Math.sin(angle * 2) * 0.6;
                    x = center.field("x").value + Math.cos(angle) * ringRadius * (1 - Math.abs(tilt) * 0.5);
                    z = center.field("z").value + Math.sin(angle) * ringRadius * (1 - Math.abs(tilt) * 0.5);
                    y = center.field("y").value + Math.sin(angle) * ringRadius * Math.abs(tilt) * 0.8 + verticalMix;
                }
                
                try {
                    const tf = obj.method("get_transform").invoke();
                    tf.method("set_position").invoke([x, y, z]);
                    
                    const lookPos = Vector3.method("op_Subtraction", 2).invoke(center, [x, y, z]);
                    const rot = Quaternion.method("LookRotation", 1).invoke(lookPos);
                    tf.method("set_rotation").invoke(rot);
                } catch(e) {}
            }
        }
    },
    isTogglable: true,
    toolTip: "Creates two rings of Christmas boxes that oscillate between vertical and horizontal orbits (faster speed)."
}),


new ButtonInfo({
    buttonText: "Spiral Christmas Boxes",
    enableMethod: () => {
        if (spiralChristmasEnabled) return;
        spiralChristmasEnabled = true;
        spiralChristmasAngle = 0;
        spiralChristmasHeight = 0;
        
        for (let i = 0; i < 30; i++) {
            const box = spawnNetworkPrefab("ChristmasBox", [0, 0, 0], identityQuaternion);
            if (box && !box.isNull()) {
                spiralChristmasObjects.push(box);
            }
        }
        sendNotification("Spiral Christmas Boxes Spawned!", false);
    },
    disableMethod: () => {
        spiralChristmasEnabled = false;
        for (let i = 0; i < spiralChristmasObjects.length; i++) {
            const obj = spiralChristmasObjects[i];
            if (obj && !obj.isNull()) {
                try {
                    const runner = obj.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(obj);
                    }
                } catch(e) {}
            }
        }
        spiralChristmasObjects = [];
        sendNotification("Spiral Christmas Boxes Removed", false);
    },
    method: () => {
        if (!spiralChristmasEnabled) return;
        
        const center = getTransform(headCollider).method("get_position").invoke();
        const radius = 3.5;
        const speed = 1.8;
        const riseSpeed = 0.7;
        
        spiralChristmasAngle += speed * deltaTime;
        spiralChristmasHeight += riseSpeed * deltaTime;
        
        if (spiralChristmasHeight > 7.0) spiralChristmasHeight = 0;
        
        for (let i = 0; i < spiralChristmasObjects.length; i++) {
            const obj = spiralChristmasObjects[i];
            if (!obj || obj.isNull()) continue;
            
            const angleOffset = (Math.PI * 2 / spiralChristmasObjects.length) * i;
            const angle = spiralChristmasAngle + angleOffset;
            const x = center.field("x").value + Math.cos(angle) * radius;
            const z = center.field("z").value + Math.sin(angle) * radius;
            const y = center.field("y").value + (spiralChristmasHeight + (i * 0.1)) % 7.0;
            
            try {
                const tf = obj.method("get_transform").invoke();
                tf.method("set_position").invoke([x, y, z]);
                
                const spinRot = Quaternion.method("Euler").invoke(0, spiralChristmasAngle * 200, 0);
                tf.method("set_rotation").invoke(spinRot);
            } catch(e) {}
        }
    },
    isTogglable: true,
    toolTip: "Creates 30 Christmas boxes that spiral upward while spinning."
}),

new ButtonInfo({
    buttonText: "Spiral Selling Machines",
    enableMethod: () => {
        if (spiralEnabled) return;
        spiralEnabled = true;
        spiralAngle = 0;
        spiralHeight = 0;
        
        for (let i = 0; i < 30; i++) {
            const machine = spawnNetworkPrefab("ItemSellingMachineController", [0, 0, 0], identityQuaternion);
            if (machine && !machine.isNull()) {
                spiralObjects.push(machine);
            }
        }
        sendNotification("Spiral Selling Machines Spawned!", false);
    },
    disableMethod: () => {
        spiralEnabled = false;
        for (let i = 0; i < spiralObjects.length; i++) {
            const obj = spiralObjects[i];
            if (obj && !obj.isNull()) {
                try {
                    const runner = obj.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(obj);
                    }
                } catch(e) {}
            }
        }
        spiralObjects = [];
        sendNotification("Spiral Selling Machines Removed", false);
    },
    method: () => {
        if (!spiralEnabled) return;
        
        const center = getTransform(headCollider).method("get_position").invoke();
        const radius = 4.0;
        const speed = 1.5;
        const riseSpeed = 0.8;
        
        spiralAngle += speed * deltaTime;
        spiralHeight += riseSpeed * deltaTime;
        
        if (spiralHeight > 8.0) spiralHeight = 0;
        
        for (let i = 0; i < spiralObjects.length; i++) {
            const obj = spiralObjects[i];
            if (!obj || obj.isNull()) continue;
            
            const angleOffset = (Math.PI * 2 / spiralObjects.length) * i;
            const angle = spiralAngle + angleOffset;
            const x = center.field("x").value + Math.cos(angle) * radius;
            const z = center.field("z").value + Math.sin(angle) * radius;
            const y = center.field("y").value + (spiralHeight + (i * 0.08)) % 8.0;
            
            try {
                const tf = obj.method("get_transform").invoke();
                tf.method("set_position").invoke([x, y, z]);
                
                const spinRot = Quaternion.method("Euler").invoke(0, spiralAngle * 180, 0);
                tf.method("set_rotation").invoke(spinRot);
            } catch(e) {}
        }
    },
    isTogglable: true,
    toolTip: "Creates 30 selling machines that spiral upward while spinning."
}),
    new ButtonInfo({
        buttonText: "Christmas Box Orbit",
        enableMethod: () => {
            if (orbitEnabled) {
                sendNotification("Turn OFF current orbit first!", false);
                return;
            }
            orbitEnabled = true;
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 / 8) * i;
                const headPos = getTransform(headCollider).method("get_position").invoke();
                const x = headPos.field("x").value + Math.cos(angle) * 3.0;
                const z = headPos.field("z").value + Math.sin(angle) * 3.0;
                const y = headPos.field("y").value + 1.0;
                const box = spawnNetworkPrefab("ChristmasBox", [x, y, z], identityQuaternion);
                if (box && !box.isNull()) {
                    orbitPrefabs.push(box);
                    orbiters.push({ obj: box, angle: angle });
                }
            }
            sendNotification(orbitPrefabs.length + " Christmas boxes orbiting!", false);
        },
        disableMethod: () => {
            orbitEnabled = false;
            cleanupOrbiters();
            sendNotification("Christmas boxes removed!", false);
        },
        method: () => { updateOrbit(); },
        isTogglable: true,
        toolTip: "Spawns REAL ChristmasBox prefabs that orbit around your head."
    }),

new ButtonInfo({
    buttonText: "Christmas Box Chain",
    enableMethod: () => {
        if (chainEnabled) return;
        chainEnabled = true;
        
        for (let i = 0; i < CHAIN_LENGTH; i++) {
            const box = spawnNetworkPrefab("ChristmasBox", [0, 0, 0], identityQuaternion);
            if (box && !box.isNull()) {
                chainObjects.push(box);
            }
        }
        
        sendNotification("Christmas Box Chain Spawned!", false);
    },
    disableMethod: () => {
        chainEnabled = false;
        for (let i = 0; i < chainObjects.length; i++) {
            const obj = chainObjects[i];
            if (obj && !obj.isNull()) {
                try {
                    const runner = obj.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(obj);
                    }
                } catch(e) {}
            }
        }
        chainObjects = [];
        sendNotification("Christmas Box Chain Removed", false);
    },
    method: () => {
        if (!chainEnabled) return;
        
        const handPos = rightHandTransform.method("get_position").invoke();
        const handForward = rightHandTransform.method("get_forward").invoke();
        const handRight = rightHandTransform.method("get_right").invoke();
        const handUp = rightHandTransform.method("get_up").invoke();
        
        for (let i = 0; i < chainObjects.length; i++) {
            const obj = chainObjects[i];
            if (!obj || obj.isNull()) continue;
            
            const forwardOffset = (i + 1) * CHAIN_SPACING;
            const offsetForward = Vector3.method("op_Multiply", 2).invoke(handForward, forwardOffset);
            
            const sideSway = Math.sin(i * 0.8) * 0.12;
            const upSway = Math.cos(i * 0.5) * 0.08;
            const offsetRight = Vector3.method("op_Multiply", 2).invoke(handRight, sideSway);
            const offsetUp = Vector3.method("op_Multiply", 2).invoke(handUp, upSway);
            
            const finalPos = Vector3.method("op_Addition").invoke(
                handPos,
                Vector3.method("op_Addition").invoke(
                    offsetForward,
                    Vector3.method("op_Addition").invoke(offsetRight, offsetUp)
                )
            );
            
            try {
                const tf = obj.method("get_transform").invoke();
                tf.method("set_position").invoke(finalPos);
                
                const lookRot = Quaternion.method("LookRotation", 1).invoke(handForward);
                tf.method("set_rotation").invoke(lookRot);
            } catch(e) {}
        }
    },
    isTogglable: true,
    toolTip: "Creates a chain of Christmas boxes extending outward from your hand, each one further away."
}),

 new ButtonInfo({
  buttonText: "ChristmasBox Dome self",
  method: () => {
    const center = AssemblyCSharp.class("AnimalCompany.PlayerController").method("get_instance").invoke().method("get_head").invoke();

    function spawnorbitobject() {
      orbiters = [];

      const rings = [
        { count: 1,  elevation:  Math.PI / 2,        radius: 0.0 }, // 
        { count: 8,  elevation:  Math.PI * 5 / 12,   radius: 1.5 }, // 
        { count: 14, elevation:  Math.PI / 3,        radius: 2.8 }, // 
        { count: 18, elevation:  Math.PI / 4,        radius: 3.5 }, // 
        { count: 22, elevation:  Math.PI / 6,        radius: 4.0 }, // 
        { count: 26, elevation:  Math.PI / 12,       radius: 4.3 }, // 
        { count: 26, elevation:  0,                  radius: 4.5 }, // 
        { count: 22, elevation: -Math.PI / 12,       radius: 4.3 }, // 
        { count: 18, elevation: -Math.PI / 6,        radius: 4.0 }, // 
        { count: 15, elevation: -Math.PI / 3,        radius: 2.8 }, // 
      ];

      for (const ring of rings) {
        for (let i = 0; i < ring.count; i++) {
          const angle = (Math.PI * 2 / Math.max(ring.count, 1)) * i;
          const x = Math.cos(angle) * ring.radius;
          const y = Math.sin(ring.elevation) * 4.5;
          const z = Math.sin(angle) * ring.radius;

          const offset = Vector3.alloc();
          offset.method(".ctor").overload("System.Single", "System.Single", "System.Single").invoke(x, y, z);

          let centerPos2 = center.method("get_position").invoke();
          let spawnPos = Vector3.method("op_Addition").invoke(centerPos2, [
            offset.field("x").value,
            offset.field("y").value,
            offset.field("z").value,
          ]);

          let no = spawnNetworkPrefab("ChristmasBox", spawnPos, Quaternion.method("get_identity").invoke());
          if (!no) continue;
          orbitprefabs.push(no);

          let go = no.method("get_gameObject").invoke();
          if (!go) continue;
          let tf = go.method("get_transform").invoke();

          orbiters.push({ transform: tf, angle, radius: ring.radius, elevation: ring.elevation });
        }
      }
    }

    if (orbitprefabs.length < 170) spawnorbitobject();

    let delta = Time.method("get_deltaTime").invoke();
    let centerPos = center.method("get_position").invoke();

    for (let orb of orbiters) {
      if (orb.radius > 0.01) orb.angle += 1.5 * delta;

      const x = Math.cos(orb.angle) * orb.radius;
      const y = Math.sin(orb.elevation) * 4.5;
      const z = Math.sin(orb.angle) * orb.radius;

      const offset = Vector3.alloc();
      offset.method(".ctor").overload("System.Single", "System.Single", "System.Single").invoke(x, y, z);

      let newPos = Vector3.method("op_Addition").invoke(centerPos, [
        offset.field("x").value,
        offset.field("y").value,
        offset.field("z").value,
      ]);

      orb.transform.method("set_position").invoke(newPos);
    }
  },
  disableMethod: () => {
    for (let i = 0; i < orbitprefabs.length; i++) {
      const prefab = orbitprefabs[i];
      if (!prefab) return;
      const runner = prefab.method("get_Runner").invoke();
      if (runner && !runner.isNull()) runner.method("Despawn").invoke(prefab);
    }
    orbitprefabs = [];
    orbiters = [];
  },
  isTogglable: true,
  toolTip: "Creates 170 XmasBoxes in a full sphere around you."
}),

new ButtonInfo({
    buttonText: "Selling Machine Orbit",
    enableMethod: () => {
        if (orbitEnabled) {
            sendNotification("Turn OFF current orbit first!", false);
            return;
        }
        orbitEnabled = true;
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i;
            const headPos = getTransform(headCollider).method("get_position").invoke();
            const x = headPos.field("x").value + Math.cos(angle) * 20.0;  
            const z = headPos.field("z").value + Math.sin(angle) * 20.0;  
            const y = headPos.field("y").value + 0.5;
            const machine = spawnNetworkPrefab("ItemSellingMachineController", [x, y, z], identityQuaternion);
            if (machine && !machine.isNull()) {
                orbitPrefabs.push(machine);
                orbiters.push({ obj: machine, angle: angle });
            }
        }
        sendNotification(orbitPrefabs.length + " Selling machines orbiting!", false);
    },
    disableMethod: () => {
        orbitEnabled = false;
        cleanupOrbiters();
        sendNotification("Selling machines removed!", false);
    },
    method: () => { updateOrbit(); },
    isTogglable: true,
    toolTip: "Spawns ItemSellingMachineController prefabs that orbit around your head."
}),

new ButtonInfo({
    buttonText: "Floating Selling Machine",
    enableMethod: () => {
        if (floatingMachineEnabled) return;
        floatingMachineEnabled = true;
        
        const spawnPos = rightHandTransform.method("get_position").invoke();
        const spawnPosAbove = Vector3.method("op_Addition").invoke(spawnPos, [0, 2, 0]);
        floatingMachine = spawnNetworkPrefab("ItemSellingMachineController", spawnPosAbove, identityQuaternion);
        
        if (floatingMachine && !floatingMachine.isNull()) {
            sendNotification("Floating Selling Machine Spawned!", false);
            floatingMachineState = "up";
            floatingMachineRotation = 0;
        } else {
            sendNotification("Failed to spawn! Join a lobby first.", false);
            floatingMachineEnabled = false;
        }
    },
    disableMethod: () => {
        floatingMachineEnabled = false;
        if (floatingMachine && !floatingMachine.isNull()) {
            try {
                const runner = floatingMachine.method("get_Runner").invoke();
                if (runner && !runner.isNull()) {
                    runner.method("Despawn").invoke(floatingMachine);
                }
            } catch(e) {}
            floatingMachine = null;
        }
        sendNotification("Floating Selling Machine Removed", false);
    },
    method: () => {
        if (!floatingMachineEnabled || !floatingMachine || floatingMachine.isNull()) return;
        
        try {
            const tf = floatingMachine.method("get_transform").invoke();
            const currentPos = tf.method("get_position").invoke();
            const up = Vector3.field("upVector").value;
            const speed = 1.5;
            const pauseDuration = 0.8;
            const maxHeight = 3.5;
            const minHeight = 0.5;
            
            const currentY = currentPos.field("y").value;
            const startY = currentPos.field("y").value - (floatingMachineState === "up" ? 0 : 0);
            
            if (floatingMachineState === "up") {
                let newY = currentY + (speed * deltaTime);
                if (newY >= maxHeight) {
                    newY = maxHeight;
                    floatingMachineState = "pauseUp";
                    floatingMachinePauseTimer = time + pauseDuration;
                }
                tf.method("set_position").invoke([currentPos.field("x").value, newY, currentPos.field("z").value]);
                
            } else if (floatingMachineState === "pauseUp") {
                if (time >= floatingMachinePauseTimer) {
                    floatingMachineState = "down";
                }
                
            } else if (floatingMachineState === "down") {
                let newY = currentY - (speed * deltaTime);
                if (newY <= minHeight) {
                    newY = minHeight;
                    floatingMachineState = "pauseDown";
                    floatingMachinePauseTimer = time + pauseDuration;
                }
                tf.method("set_position").invoke([currentPos.field("x").value, newY, currentPos.field("z").value]);
                
            } else if (floatingMachineState === "pauseDown") {
                if (time >= floatingMachinePauseTimer) {
                    floatingMachineState = "up";
                }
            }
            
            floatingMachineRotation += 30 * deltaTime;
            if (floatingMachineRotation > 360) floatingMachineRotation -= 360;
            const rotation = Quaternion.method("Euler").invoke(floatingMachineRotation, 0, 0);
            tf.method("set_rotation").invoke(rotation);
            
        } catch(e) {
            console.log("Floating machine error: " + e);
        }
    },
    isTogglable: true,
    toolTip: "Spawns a selling machine that floats up and down slowly while rotating."
}),

new ButtonInfo({
    buttonText: "Floating Christmas Box",
    enableMethod: () => {
        if (floatingChristmasEnabled) return;
        floatingChristmasEnabled = true;
        
        const spawnPos = rightHandTransform.method("get_position").invoke();
        const spawnPosAbove = Vector3.method("op_Addition").invoke(spawnPos, [0, 2, 0]);
        floatingChristmas = spawnNetworkPrefab("ChristmasBox", spawnPosAbove, identityQuaternion);
        
        if (floatingChristmas && !floatingChristmas.isNull()) {
            sendNotification("Floating Christmas Box Spawned!", false);
            floatingChristmasState = "up";
            floatingChristmasRotation = 0;
        } else {
            sendNotification("Failed to spawn! Join a lobby first.", false);
            floatingChristmasEnabled = false;
        }
    },
    disableMethod: () => {
        floatingChristmasEnabled = false;
        if (floatingChristmas && !floatingChristmas.isNull()) {
            try {
                const runner = floatingChristmas.method("get_Runner").invoke();
                if (runner && !runner.isNull()) {
                    runner.method("Despawn").invoke(floatingChristmas);
                }
            } catch(e) {}
            floatingChristmas = null;
        }
        sendNotification("Floating Christmas Box Removed", false);
    },
    method: () => {
        if (!floatingChristmasEnabled || !floatingChristmas || floatingChristmas.isNull()) return;
        
        try {
            const tf = floatingChristmas.method("get_transform").invoke();
            const currentPos = tf.method("get_position").invoke();
            const speed = 1.5;
            const pauseDuration = 0.8;
            const maxHeight = 3.5;
            const minHeight = 0.5;
            
            const currentY = currentPos.field("y").value;
            
            if (floatingChristmasState === "up") {
                let newY = currentY + (speed * deltaTime);
                if (newY >= maxHeight) {
                    newY = maxHeight;
                    floatingChristmasState = "pauseUp";
                    floatingChristmasPauseTimer = time + pauseDuration;
                }
                tf.method("set_position").invoke([currentPos.field("x").value, newY, currentPos.field("z").value]);
                
            } else if (floatingChristmasState === "pauseUp") {
                if (time >= floatingChristmasPauseTimer) {
                    floatingChristmasState = "down";
                }
                
            } else if (floatingChristmasState === "down") {
                let newY = currentY - (speed * deltaTime);
                if (newY <= minHeight) {
                    newY = minHeight;
                    floatingChristmasState = "pauseDown";
                    floatingChristmasPauseTimer = time + pauseDuration;
                }
                tf.method("set_position").invoke([currentPos.field("x").value, newY, currentPos.field("z").value]);
                
            } else if (floatingChristmasState === "pauseDown") {
                if (time >= floatingChristmasPauseTimer) {
                    floatingChristmasState = "up";
                }
            }
            
            floatingChristmasRotation += 45 * deltaTime;
            if (floatingChristmasRotation > 360) floatingChristmasRotation -= 360;
            const rotation = Quaternion.method("Euler").invoke(0, floatingChristmasRotation, 0);
            tf.method("set_rotation").invoke(rotation);
            
        } catch(e) {
            console.log("Floating Christmas error: " + e);
        }
    },
    isTogglable: true,
    toolTip: "Spawns a Christmas Box that floats up and down slowly while rotating."
}),

    new ButtonInfo({
        buttonText: "Custom Prefab Orbit: " + prefabList[prefabIndex].substring(0, 18),
        enableMethod: () => {
            if (orbitEnabled) {
                sendNotification("Turn OFF current orbit first!", false);
                return;
            }
            orbitEnabled = true;
            const prefabName = prefabList[prefabIndex];
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 / 8) * i;
                const headPos = getTransform(headCollider).method("get_position").invoke();
                const x = headPos.field("x").value + Math.cos(angle) * 3.0;
                const z = headPos.field("z").value + Math.sin(angle) * 3.0;
                const y = headPos.field("y").value + 1.0;
                const obj = spawnNetworkPrefab(prefabName, [x, y, z], identityQuaternion);
                if (obj && !obj.isNull()) {
                    orbitPrefabs.push(obj);
                    orbiters.push({ obj: obj, angle: angle });
                }
            }
            sendNotification(orbitPrefabs.length + " " + prefabName + " orbiting!", false);
        },
        disableMethod: () => {
            orbitEnabled = false;
            cleanupOrbiters();
            sendNotification("Custom prefabs removed!", false);
        },
        method: () => { updateOrbit(); },
        isTogglable: true,
        toolTip: "Spawns your selected prefab from the list around your head."
    }),

    
    new ButtonInfo({
        buttonText: "Change Custom Prefab Orbit +",
        method: () => {
            prefabIndex++;
            prefabIndex = ((prefabIndex % prefabList.length) + prefabList.length) % prefabList.length;
            sendNotification("Custom Prefab: " + prefabList[prefabIndex], false);
            reloadMenu();
        },
        isTogglable: false,
        toolTip: "Goes forward through the prefab list for Custom Prefab Orbit."
    }),

    new ButtonInfo({
        buttonText: "Change Custom Prefab Orbit -",
        method: () => {
            prefabIndex--;
            prefabIndex = ((prefabIndex % prefabList.length) + prefabList.length) % prefabList.length;
            sendNotification("Custom Prefab: " + prefabList[prefabIndex], false);
            reloadMenu();
        },
        isTogglable: false,
        toolTip: "Goes backward through the prefab list for Custom Prefab Orbit."
            }),

        new ButtonInfo({
        buttonText: "ChristmasBox Hand Follow",
        enableMethod: () => {
            followedPrefabObject = null;
            followedPrefabName = "";
        },
        disableMethod: () => {
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                try {
                    const runner = followedPrefabObject.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(followedPrefabObject);
                    }
                } catch(e) {}
                followedPrefabObject = null;
            }
            followedPrefabName = "";
        },
        method: () => {
            const name = "ChristmasBox";
            const zOffset = 1.25;
            
            if (!followedPrefabObject || followedPrefabObject.isNull() || followedPrefabName !== name) {
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    try {
                        const runner = followedPrefabObject.method("get_Runner").invoke();
                        if (runner && !runner.isNull()) {
                            runner.method("Despawn").invoke(followedPrefabObject);
                        }
                    } catch(e) {}
                }
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                followedPrefabObject = spawnNetworkPrefab(name, finalPos, rightHandTransform.method("get_rotation").invoke());
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    followedPrefabName = name;
                }
            }
            
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                const tf = followedPrefabObject.method("get_transform").invoke();
                tf.method("set_position").invoke(finalPos);
                tf.method("set_rotation").invoke(rightHandTransform.method("get_rotation").invoke());
            }
        },
        isTogglable: true,
        toolTip: "Keeps a ChristmasBox prefab synced to your right hand (1.25 offset)."
    }),

    new ButtonInfo({
    buttonText: "Spawn ThunderController (lightning sounds)",
    enableMethod: () => {
        if (thunderEnabled) return;
        thunderEnabled = true;
        
        const spawnPos = getTransform(headCollider).method("get_position").invoke();
        
        thunderObject = spawnNetworkPrefab("ThunderController", spawnPos, identityQuaternion);
        
        if (thunderObject && !thunderObject.isNull()) {
            sendNotification("ThunderController Spawned!", false);
        } else {
            sendNotification("Failed to spawn! Join a lobby first.", false);
            thunderEnabled = false;
        }
    },
    disableMethod: () => {
        thunderEnabled = false;
        if (thunderObject && !thunderObject.isNull()) {
            try {
                const runner = thunderObject.method("get_Runner").invoke();
                if (runner && !runner.isNull()) {
                    runner.method("Despawn").invoke(thunderObject);
                }
            } catch(e) {}
            thunderObject = null;
        }
        sendNotification("ThunderController Removed", false);
    },
    isTogglable: true,
    toolTip: "Spawns ThunderController at your position. Does not follow you."
}),
    
    new ButtonInfo({
        buttonText: "Vehicle Buggy Hand Follow",
        enableMethod: () => {
            followedPrefabObject = null;
            followedPrefabName = "";
        },
        disableMethod: () => {
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                try {
                    const runner = followedPrefabObject.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(followedPrefabObject);
                    }
                } catch(e) {}
                followedPrefabObject = null;
            }
            followedPrefabName = "";
        },
        method: () => {
            const name = "Vehicle_Buggy";
            const zOffset = 1.50;
            
            if (!followedPrefabObject || followedPrefabObject.isNull() || followedPrefabName !== name) {
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    try {
                        const runner = followedPrefabObject.method("get_Runner").invoke();
                        if (runner && !runner.isNull()) {
                            runner.method("Despawn").invoke(followedPrefabObject);
                        }
                    } catch(e) {}
                }
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                followedPrefabObject = spawnNetworkPrefab(name, finalPos, rightHandTransform.method("get_rotation").invoke());
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    followedPrefabName = name;
                }
            }
            
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                const tf = followedPrefabObject.method("get_transform").invoke();
                tf.method("set_position").invoke(finalPos);
                tf.method("set_rotation").invoke(rightHandTransform.method("get_rotation").invoke());
            }
        },
        isTogglable: true,
        toolTip: "Keeps a Vehicle_Buggy prefab synced to your right hand (1.50 offset)."
    }),
    
    new ButtonInfo({
        buttonText: "Selling Machine Hand Follow",
        enableMethod: () => {
            followedPrefabObject = null;
            followedPrefabName = "";
        },
        disableMethod: () => {
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                try {
                    const runner = followedPrefabObject.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(followedPrefabObject);
                    }
                } catch(e) {}
                followedPrefabObject = null;
            }
            followedPrefabName = "";
        },
        method: () => {
            const name = "ItemSellingMachineController";
            const zOffset = 2.00;
            
            if (!followedPrefabObject || followedPrefabObject.isNull() || followedPrefabName !== name) {
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    try {
                        const runner = followedPrefabObject.method("get_Runner").invoke();
                        if (runner && !runner.isNull()) {
                            runner.method("Despawn").invoke(followedPrefabObject);
                        }
                    } catch(e) {}
                }
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                followedPrefabObject = spawnNetworkPrefab(name, finalPos, rightHandTransform.method("get_rotation").invoke());
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    followedPrefabName = name;
                }
            }
            
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                const tf = followedPrefabObject.method("get_transform").invoke();
                tf.method("set_position").invoke(finalPos);
                tf.method("set_rotation").invoke(rightHandTransform.method("get_rotation").invoke());
            }
        },
        isTogglable: true,
        toolTip: "Keeps an ItemSellingMachineController prefab synced to your right hand (2.00 offset)."
    }),

    
    
    new ButtonInfo({
        buttonText: "GiantRock Hand Follow",
        enableMethod: () => {
            followedPrefabObject = null;
            followedPrefabName = "";
        },
        disableMethod: () => {
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                try {
                    const runner = followedPrefabObject.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(followedPrefabObject);
                    }
                } catch(e) {}
                followedPrefabObject = null;
            }
            followedPrefabName = "";
        },
        method: () => {
            const name = "GiantRockObject";
            const zOffset = 1.50;
            
            if (!followedPrefabObject || followedPrefabObject.isNull() || followedPrefabName !== name) {
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    try {
                        const runner = followedPrefabObject.method("get_Runner").invoke();
                        if (runner && !runner.isNull()) {
                            runner.method("Despawn").invoke(followedPrefabObject);
                        }
                    } catch(e) {}
                }
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                followedPrefabObject = spawnNetworkPrefab(name, finalPos, rightHandTransform.method("get_rotation").invoke());
                if (followedPrefabObject && !followedPrefabObject.isNull()) {
                    followedPrefabName = name;
                }
            }
            
            if (followedPrefabObject && !followedPrefabObject.isNull()) {
                const spawnPos = rightHandTransform.method("get_position").invoke();
                const handForward = rightHandTransform.method("get_forward").invoke();
                const offset = Vector3.method("op_Multiply", 2).invoke(handForward, zOffset);
                const finalPos = Vector3.method("op_Addition", 2).invoke(spawnPos, offset);
                const tf = followedPrefabObject.method("get_transform").invoke();
                tf.method("set_position").invoke(finalPos);
                tf.method("set_rotation").invoke(rightHandTransform.method("get_rotation").invoke());
            }
        },
        isTogglable: true,
        toolTip: "Keeps a GiantRockObject prefab synced to your right hand (1.50 offset)."
    }),
    
new ButtonInfo({
    buttonText: "Delete ALL Prefabs",
    method: () => {
        let count = 0;
        try {
            const NOClass = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkObject");
            const allNetObjs = Object.method("FindObjectsByType", 1).inflate(NOClass).invoke(0);
            
            for (let i = 0; i < allNetObjs.length; i++) {
                const netObj = allNetObjs.get(i);
                if (!netObj || netObj.isNull()) continue;
                
                try {
                    const go = netObj.method("get_gameObject").invoke();
                    const name = go.method("get_name").invoke().toString().toLowerCase();
                    
                    if (name.includes("netplayer") || name.includes("watch") || name.includes("rig") || name.includes("player")) {
                        continue;
                    }
                    
                    const runner = netObj.method("get_Runner").invoke();
                    if (runner && !runner.isNull()) {
                        runner.method("Despawn").invoke(netObj);
                        count++;
                    }
                } catch(e) {}
            }
            
            orbitPrefabs = [];
            orbiters = [];
            
            sendNotification("Deleted " + count + " prefabs from the game!", false);
        } catch(e) {
            console.log("Delete prefabs error: " + e);
            sendNotification("Error deleting prefabs", false);
        }
    },
    isTogglable: false,
    toolTip: "Deletes EVERY spawned prefab in the game world (players are safe)."
}),
      new ButtonInfo({
        buttonText: "Orbit Players",
        enableMethod: () => {
            playerOrbitEnabled = true;
            sendNotification("Orbit Players ON - Others will circle you!", false);
        },
        disableMethod: () => {
            playerOrbitEnabled = false;
            sendNotification("Orbit Players OFF", false);
        },
        method: () => {
            if (!playerOrbitEnabled) return;
            if (frameCount % 2 !== 0) return; 
            
            try {
                const myPos = getTransform(headCollider).method("get_position").invoke();
                const allNetPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                
                const otherPlayers = [];
                for (let i = 0; i < allNetPlayers.length; i++) {
                    const p = allNetPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        otherPlayers.push(p);
                    }
                }
                
                if (otherPlayers.length === 0) return;
                
                for (let i = 0; i < otherPlayers.length; i++) {
                    const target = otherPlayers[i];
                    const angle = (time * 1.5) + (i * (Math.PI * 2 / otherPlayers.length));
                    const radius = 4.0;
                    
                    const x = myPos.field("x").value + Math.cos(angle) * radius;
                    const z = myPos.field("z").value + Math.sin(angle) * radius;
                    const y = myPos.field("y").value + 0.5;
                    
                    try {
                        target.method("RPC_Teleport").invoke([x, y, z]);
                    } catch(e) {}
                }
            } catch(e) {
                console.log("Orbit Players error: " + e);
            }
        },
        isTogglable: true,
        toolTip: "Forces all other players to orbit around you!"
    }),

new ButtonInfo({
    buttonText: "Spawn Giant Christmas Box",
    enableMethod: () => {
        if (giantChristmasEnabled) return;
        giantChristmasEnabled = true;
        
        const pos = rightHandTransform.method("get_position").invoke();
        giantChristmas = spawnNetworkPrefab("ChristmasBox", pos, identityQuaternion);
        
        if (giantChristmas && !giantChristmas.isNull()) {
            const tf = giantChristmas.method("get_transform").invoke();
            tf.method("set_localScale").invoke([giantChristmasSize, giantChristmasSize, giantChristmasSize]);
            sendNotification("Giant Christmas Box Spawned! Size: " + giantChristmasSize, false);
        } else {
            sendNotification("Failed to spawn!", false);
            giantChristmasEnabled = false;
        }
    },
    disableMethod: () => {
        giantChristmasEnabled = false;
        if (giantChristmas && !giantChristmas.isNull()) {
            try {
                const runner = giantChristmas.method("get_Runner").invoke();
                if (runner && !runner.isNull()) runner.method("Despawn").invoke(giantChristmas);
            } catch(e) {}
            giantChristmas = null;
        }
        sendNotification("Giant Christmas Box Removed", false);
    },
    isTogglable: true,
    toolTip: "Spawns a giant Christmas box that you can resize."
}),

new ButtonInfo({
    buttonText: "Christmas Size +",
    method: () => {
        if (!giantChristmasEnabled || !giantChristmas || giantChristmas.isNull()) {
            sendNotification("Spawn the Giant Christmas Box first!", false);
            return;
        }
        giantChristmasSize += 0.5;
        if (giantChristmasSize > 10) giantChristmasSize = 10;
        
        const tf = giantChristmas.method("get_transform").invoke();
        tf.method("set_localScale").invoke([giantChristmasSize, giantChristmasSize, giantChristmasSize]);
        
        const netObj = giantChristmas.method("get_Object").invoke();
        if (netObj && !netObj.isNull()) {
            netObj.method("RequestStateAuthority").invoke();
        }
        
        sendNotification("Christmas Box Size: " + giantChristmasSize, false);
    },
    isTogglable: false,
    toolTip: "Increases the size of the spawned Christmas box."
}),

new ButtonInfo({
    buttonText: "Christmas Size -",
    method: () => {
        if (!giantChristmasEnabled || !giantChristmas || giantChristmas.isNull()) {
            sendNotification("Spawn the Giant Christmas Box first!", false);
            return;
        }
        giantChristmasSize -= 0.5;
        if (giantChristmasSize < 0.5) giantChristmasSize = 0.5;
        
        const tf = giantChristmas.method("get_transform").invoke();
        tf.method("set_localScale").invoke([giantChristmasSize, giantChristmasSize, giantChristmasSize]);
        
        const netObj = giantChristmas.method("get_Object").invoke();
        if (netObj && !netObj.isNull()) {
            netObj.method("RequestStateAuthority").invoke();
        }
        
        sendNotification("Christmas Box Size: " + giantChristmasSize, false);
    },
    isTogglable: false,
    toolTip: "Decreases the size of the spawned Christmas box."
}),

new ButtonInfo({
    buttonText: "Spawn Giant Selling Machine",
    enableMethod: () => {
        if (giantMachineEnabled) return;
        giantMachineEnabled = true;
        
        const pos = rightHandTransform.method("get_position").invoke();
        giantMachine = spawnNetworkPrefab("ItemSellingMachineController", pos, identityQuaternion);
        
        if (giantMachine && !giantMachine.isNull()) {
            const tf = giantMachine.method("get_transform").invoke();
            tf.method("set_localScale").invoke([giantMachineSize, giantMachineSize, giantMachineSize]);
            sendNotification("Giant Selling Machine Spawned! Size: " + giantMachineSize, false);
        } else {
            sendNotification("Failed to spawn!", false);
            giantMachineEnabled = false;
        }
    },
    disableMethod: () => {
        giantMachineEnabled = false;
        if (giantMachine && !giantMachine.isNull()) {
            try {
                const runner = giantMachine.method("get_Runner").invoke();
                if (runner && !runner.isNull()) runner.method("Despawn").invoke(giantMachine);
            } catch(e) {}
            giantMachine = null;
        }
        sendNotification("Giant Selling Machine Removed", false);
    },
    isTogglable: true,
    toolTip: "Spawns a giant selling machine that you can resize."
}),

new ButtonInfo({
    buttonText: "Machine Size +",
    method: () => {
        if (!giantMachineEnabled || !giantMachine || giantMachine.isNull()) {
            sendNotification("Spawn the Giant Selling Machine first!", false);
            return;
        }
        giantMachineSize += 0.5;
        if (giantMachineSize > 10) giantMachineSize = 10;
        
        const tf = giantMachine.method("get_transform").invoke();
        tf.method("set_localScale").invoke([giantMachineSize, giantMachineSize, giantMachineSize]);
        
        const netObj = giantMachine.method("get_Object").invoke();
        if (netObj && !netObj.isNull()) {
            netObj.method("RequestStateAuthority").invoke();
        }
        
        sendNotification("Machine Size: " + giantMachineSize, false);
    },
    isTogglable: false,
    toolTip: "Increases the size of the spawned selling machine."
}),

new ButtonInfo({
    buttonText: "Machine Size -",
    method: () => {
        if (!giantMachineEnabled || !giantMachine || giantMachine.isNull()) {
            sendNotification("Spawn the Giant Selling Machine first!", false);
            return;
        }
        giantMachineSize -= 0.5;
        if (giantMachineSize < 0.5) giantMachineSize = 0.5;
        
        const tf = giantMachine.method("get_transform").invoke();
        tf.method("set_localScale").invoke([giantMachineSize, giantMachineSize, giantMachineSize]);
        
        const netObj = giantMachine.method("get_Object").invoke();
        if (netObj && !netObj.isNull()) {
            netObj.method("RequestStateAuthority").invoke();
        }
        
        sendNotification("Machine Size: " + giantMachineSize, false);
    },
    isTogglable: false,
    toolTip: "Decreases the size of the spawned selling machine."
}),
            
 ],
    
// ── [8] Item/Beta Mods ──────────────────────────────────────────────────────────
[
     new ButtonInfo({
        buttonText: "Back to Main",
        method: () => { currentCategory = 0; currentPage = 0; },
        isTogglable: false,
        toolTip: "Returns to main category."
    }),


new ButtonInfo({
    buttonText: "Prefab Gun",
    enableMethod: () => { prefabGunEnabled = true; mobGunEnabled = false; spawnGunEnabled = false; },
    disableMethod: () => { prefabGunEnabled = false; },
    method: () => {
        if (!prefabGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull() || time < lastGunTime) return;
        lastGunTime = time + 0.3;
        try {
            const hitPoint = gunData.endPosition;
            const prefabName = prefabList[prefabIndex];
            const result = spawnNetworkPrefab(prefabName, hitPoint, identityQuaternion);
            if (!result || result.isNull()) {
                sendNotification("Prefab spawn failed: " + prefabName, false);
            } else {
                sendNotification("Spawned prefab: " + prefabName, false);
            }
        } catch(e) {
            sendNotification("Prefab gun error: " + e, false);
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim laser, pull trigger to spawn selected prefab at laser dot."
}),

new ButtonInfo({
    buttonText: "Spawn Gun",
    enableMethod: () => { spawnGunEnabled = true; prefabGunEnabled = false; },
    disableMethod: () => { spawnGunEnabled = false; },
    method: () => {
        if (!spawnGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        try {
            const hitPoint = gunData.endPosition;
            const result = spawnItemAtPos(itemIDs[itemIndex], hitPoint, identityQuaternion);
            if (!result || result.handle.isNull()) {
                sendNotification("Spawn failed: " + itemIDs[itemIndex], false);
            } else {
                sendNotification("Spawned: " + itemIDs[itemIndex], false);
            }
        } catch(e) {
            sendNotification("Spawn gun error: " + e, false);
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim, pull trigger to spawn selected item at laser dot."
}),

 new ButtonInfo({
    buttonText: "Delete ALL Items",
    method: () => {
        let count = 0;
        try {
            const allItems = Object.method("FindObjectsByType", 1).inflate(GBOClass).invoke(0);
            
            for (let i = 0; i < allItems.length; i++) {
                const item = allItems.get(i);
                if (!item || item.isNull()) continue;
                
                try {
                    const netObj = item.method("get_Object").invoke();
                    if (netObj && !netObj.isNull()) {
                        const runner = netObj.method("get_Runner").invoke();
                        if (runner && !runner.isNull()) {
                            runner.method("Despawn").invoke(netObj);
                            count++;
                        }
                    }
                } catch(e) {}
            }
            
            sendNotification("Deleted " + count + " items from the game!", false);
        } catch(e) {
            console.log("Delete all items error: " + e);
            sendNotification("Error deleting items", false);
        }
    },
    isTogglable: false,
    toolTip: "Deletes EVERY GrabbableObject item in the game world."
}),

new ButtonInfo({
    buttonText: "Rainbow All Players",
    method: () => {
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let count = 0;
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (p && !p.isNull() && !playerIsLocal(p)) {
                    const randomHue = Math.random();
                    p.method("RPC_SetColorHSV").invoke(5.0, randomHue, 1.0, 1.0);
                    count++;
                }
            }
            sendNotification("Rainbowed " + count + " players!", false);
        } catch(e) {}
    },
    isTogglable: false,
    toolTip: "Changes all other players to random colors."
}),

new ButtonInfo({
    buttonText: "Spam Rainbow All",
    enableMethod: () => {
        spamRainbowAllEnabled = true;
        sendNotification("Spam Rainbow ON - All players flashing!", false);
    },
    disableMethod: () => {
        spamRainbowAllEnabled = false;
        sendNotification("Spam Rainbow OFF", false);
    },
    method: () => {
        if (!spamRainbowAllEnabled) return;
        if (frameCount % 10 !== 0) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (p && !p.isNull() && !playerIsLocal(p)) {
                    const randomHue = Math.random();
                    p.method("RPC_SetColorHSV").invoke(0.2, randomHue, 1.0, 1.0);
                }
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Continuously flashes random colors on all other players."
}),

new ButtonInfo({
    buttonText: "Custom hue Held Item",
    method: () => {
        try {
            const grabbable = getHeldGrabbable();
            if (!grabbable || grabbable.isNull?.()) return;
            if (rightTrigger) {
                hueValue++;
                if (hueValue > 127) hueValue = -127;
            }
            if (rightGrab) {
                hueValue--;
                if (hueValue < -127) hueValue = 127;
            }
            grabbable.method("set_colorHue").invoke(hueValue);
            sendNotification("Hue: " + hueValue, false);
        } catch(e) {
            console.error(e);
        }
    },
    isTogglable: true,
    toolTip: "Hold Trigger to increase hue, Grip to decrease."
}),

new ButtonInfo({
    buttonText: "Custom saturation Held Item",
    method: () => {
        try {
            const grabbable = getHeldGrabbable();
            if (!grabbable || grabbable.isNull?.()) return;
            if (rightTrigger) {
                satValue++;
                if (satValue > 127) satValue = -127;
            }
            if (rightGrab) {
                satValue--;
                if (satValue < -127) satValue = 127;
            }
            grabbable.method("set_colorSaturation").invoke(satValue);
            sendNotification("Saturation: " + satValue, false);
        } catch(e) {
            console.error(e);
        }
    },
    isTogglable: true,
    toolTip: "Hold Trigger to increase saturation, Grip to decrease."
}),

new ButtonInfo({
    buttonText: "Custom Scale Held Item",
    method: () => {
        try {
            const grabbable = getHeldGrabbable();
            if (!grabbable || grabbable.isNull?.()) return;
            if (rightTrigger) {
                scaleValue++;
                if (scaleValue > 127) scaleValue = -127;
            }
            if (rightGrab) {
                scaleValue--;
                if (scaleValue < -127) scaleValue = 127;
            }
            grabbable.method("set_scaleModifier").invoke(scaleValue);
            sendNotification("Size: " + scaleValue, false);
        } catch(e) {
            console.error(e);
        }
    },
    isTogglable: true,
    toolTip: "Hold Trigger to increase size, Grip to decrease."
}),

new ButtonInfo({
    buttonText: "randomize Held Item",
    method: () => {
        try {
            const grabbable = getHeldGrabbable();
            if (!grabbable || grabbable.isNull?.()) return;
            hueValue++;
            satValue++;
            scaleValue++;
            if (hueValue > 127) hueValue = -127;
            if (satValue > 127) satValue = -127;
            if (scaleValue > 127) scaleValue = -127;
            grabbable.method("set_colorHue").invoke(hueValue);
            grabbable.method("set_colorSaturation").invoke(satValue);
            grabbable.method("set_scaleModifier").invoke(scaleValue);
            sendNotification("Item randomized!", false);
        } catch(e) {
            console.error(e);
        }
    },
    isTogglable: false,
    toolTip: "Randomizes hue, saturation, and size of held item."
}),

new ButtonInfo({
    buttonText: "Kamehameha (Blue Bags)",
    enableMethod: () => { kamehamehaEnabled = true; },
    disableMethod: () => { kamehamehaEnabled = false; },
    method: () => {
        if (!kamehamehaEnabled) return;
        if (rightTrigger && time > lastKameTime) {
            lastKameTime = time + 0.03; 
            try {
                const pos = rightHandTransform.method("get_position").invoke();
                const forward = rightHandTransform.method("get_forward").invoke();
                const rot = Quaternion.method("LookRotation", 1).invoke(forward);
                
                const result = spawnItemAtPos("item_backpack_large_base", pos, rot);
                if (result && !result.isNull()) {
                    const rb = result.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb && !rb.isNull()) {
                        rb.method("set_isKinematic").invoke(false);
                        const velocity = Vector3.method("op_Multiply", 2).invoke(forward, 50.0);
                        rb.method("set_linearVelocity").invoke(velocity);
                    }
                    const renderer = result.method("GetComponent", 1).inflate(Renderer).invoke();
                    if (renderer && !renderer.isNull()) {
                        const material = renderer.method("get_material").invoke();
                        material.method("set_color").invoke([0.2, 0.4, 1.0, 1.0]);
                    }
                }
            } catch(e) { console.log("Kamehameha error: " + e); }
        }
    },
    isTogglable: true,
    toolTip: "Hold trigger to continuously shoot blue backpacks forward!"
    }),
    ],
    // ── [9] Teleport ──────────────────────────────────────────────────────────
[
    new ButtonInfo({
        buttonText: "Back to Main",
        method: () => { currentCategory = 0; currentPage = 0; },
        isTogglable: false,
        toolTip: "Returns to main category."
    }),

    new ButtonInfo({
    buttonText: "Teleport All to Me",
    method: () => {
        try {
            const myPos = getTransform(GTPlayer).method("get_position").invoke();
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let count = 0;
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (p && !p.isNull() && !playerIsLocal(p)) {
                    p.method("RPC_Teleport").invoke(myPos);
                    count++;
                }
            }
            sendNotification("Teleported " + count + " players to you!", false);
        } catch(e) {
            sendNotification("Teleport All failed: " + e, false);
        }
    },
    isTogglable: false,
    toolTip: "Teleports every other player directly to your location."
}),
new ButtonInfo({
    buttonText: "Teleport to Jail Gun",
    enableMethod: () => { jailGunEnabled = true; },
    disableMethod: () => { jailGunEnabled = false; },
    method: () => {
        if (!jailGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull() || time < jailGunDelay) return;
        jailGunDelay = time + 0.3;
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([928.44, -542.55, 909.17]);
                sendNotification("Sent player to JAIL!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Hold right grip to aim, pull trigger to send the closest player to jail coordinates."
}),

new ButtonInfo({
    buttonText: "Teleport All to Jail",
    method: () => {
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let count = 0;
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (p && !p.isNull() && !playerIsLocal(p)) {
                    p.method("RPC_Teleport").invoke([928.44, -542.55, 909.17]);
                    count++;
                }
            }
            sendNotification("Sent " + count + " players to JAIL!", false);
        } catch(e) {
            sendNotification("Failed to send players to jail: " + e, false);
        }
    },
    isTogglable: false,
    toolTip: "Teleports every other player to jail coordinates."
}),

new ButtonInfo({
    buttonText: "Teleport Outside Of Jail",
    method: () => {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (player && !player.isNull()) {
                player.method("RPC_Teleport").invoke([932.15, 542.74, -913.65]);
                sendNotification("Teleported to Jail!", false);
            } else {
                sendNotification("Not in a lobby!", false);
            }
        } catch(e) {
            sendNotification("Teleport failed: " + e, false);
        }
    },
    isTogglable: false,
    toolTip: "Teleports you directly to outside jail coordinates."
}),

new ButtonInfo({
    buttonText: "Teleport Gun",
    isTogglable: true,
    method: () => {
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (player && !player.isNull()) {
                player.method("RPC_Teleport").invoke(hitPoint);
                sendNotification("Teleported to laser dot!", false);
            }
        } catch(e) {}
    },
    toolTip: "Hold right grip to aim laser, pull trigger to teleport YOURSELF to the laser dot."
}),

new ButtonInfo({
    buttonText: "Teleport All Gun",
    isTogglable: true,
    method: () => {
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger || !gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let count = 0;
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (p && !p.isNull() && !playerIsLocal(p)) {
                    p.method("RPC_Teleport").invoke(hitPoint);
                    count++;
                }
            }
            if (count > 0) sendNotification("Teleported " + count + " players to laser dot!", false);
        } catch(e) {}
    },
    toolTip: "Hold right grip to aim laser, pull trigger to teleport ALL OTHER players to the laser dot."
}),

    new ButtonInfo({
        buttonText: "Teleport to Skybox",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([0, 500, 0]);
                sendNotification("Teleported to Skybox!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you high into the sky."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Lake",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([-213.170, 56.764, -15.242]);
                sendNotification("Teleported to Lake!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to the lake."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Sewers",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([88.541, -103.024, 140.867]);
                sendNotification("Teleported to Sewers!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to the sewers."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Moon",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([1021.538, 980.105, 1054.145]);
                sendNotification("Teleported to Moon!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to the moon."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Spawn",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([-397.684, 2.135, -399.209]);
                sendNotification("Teleported to Spawn!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to spawn."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Water Tower",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([49.446, 50.186, -33.340]);
                sendNotification("Teleported to Water Tower!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to the water tower."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Void",
        method: () => {
            try {
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke([0, -9999999, 0]);
                sendNotification("Teleported to Void!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to the void (under the map)."
    }),

    new ButtonInfo({
        buttonText: "Teleport to Random Player",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                const otherPlayers = [];
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        otherPlayers.push(p);
                    }
                }
                if (otherPlayers.length === 0) {
                    sendNotification("No other players found!", false);
                    return;
                }
                const randomPlayer = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
                const targetPos = getTransform(randomPlayer).method("get_position").invoke();
                const player = NetPlayer.method("get_localPlayer").invoke();
                player.method("RPC_Teleport").invoke(targetPos);
                sendNotification("Teleported to random player!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports you to a random player in the server."
    }),

    new ButtonInfo({
        buttonText: "Teleport Everyone to Skybox",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let count = 0;
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        p.method("RPC_Teleport").invoke([0, 500, 0]);
                        count++;
                    }
                }
                sendNotification("Teleported " + count + " players to skybox!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports all other players to the skybox."
    }),

    new ButtonInfo({
        buttonText: "Teleport Everyone to Lake",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let count = 0;
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        p.method("RPC_Teleport").invoke([-213.170, 56.764, -15.242]);
                        count++;
                    }
                }
                sendNotification("Teleported " + count + " players to lake!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports all other players to the lake."
    }),

    new ButtonInfo({
        buttonText: "Teleport Everyone to Sewers",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let count = 0;
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        p.method("RPC_Teleport").invoke([88.541, -103.024, 140.867]);
                        count++;
                    }
                }
                sendNotification("Teleported " + count + " players to sewers!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports all other players to the sewers."
    }),

    new ButtonInfo({
        buttonText: "Teleport Everyone to Moon",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let count = 0;
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        p.method("RPC_Teleport").invoke([1021.538, 980.105, 1054.145]);
                        count++;
                    }
                }
                sendNotification("Teleported " + count + " players to moon!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports all other players to the moon."
    }),

    new ButtonInfo({
        buttonText: "Teleport Everyone to Spawn",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let count = 0;
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        p.method("RPC_Teleport").invoke([-397.684, 2.135, -399.209]);
                        count++;
                    }
                }
                sendNotification("Teleported " + count + " players to spawn!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports all other players to spawn."
    }),

    new ButtonInfo({
        buttonText: "Teleport Everyone to Void",
        method: () => {
            try {
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let count = 0;
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (p && !p.isNull() && !playerIsLocal(p)) {
                        p.method("RPC_Teleport").invoke([0, -9999999, 0]);
                        count++;
                    }
                }
                sendNotification("Teleported " + count + " players to void!", false);
            } catch(e) {}
        },
        isTogglable: false,
        toolTip: "Teleports all other players to the void."
    }),
],

// ── [10] Guns ──────────────────────────────────────────────────────────
[
new ButtonInfo({
    buttonText: "Fling Gun",
    enableMethod: () => { flingGunEnabled = true; kickGunEnabled = false; teleportGunEnabled = false; colorGunEnabled = false; spazColorGunEnabled = false; prefabGunEnabled = false; spawnGunEnabled = false; telekinesisGunEnabled = false; },
    disableMethod: () => { flingGunEnabled = false; },
    method: () => {
        if (!flingGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_AddForce").invoke([0, 800, 0]);
                sendNotification("Flinged player!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to launch them into the air."
}),

new ButtonInfo({
    buttonText: "Kick Gun",
    enableMethod: () => { kickGunEnabled = true; flingGunEnabled = false; teleportGunEnabled = false; colorGunEnabled = false; spazColorGunEnabled = false; prefabGunEnabled = false; spawnGunEnabled = false; telekinesisGunEnabled = false; },
    disableMethod: () => { kickGunEnabled = false; },
    method: () => {
        if (!kickGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                kickPlayer(closestPlayer);
                sendNotification("Kicked player!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to kick them from the lobby."
}),

new ButtonInfo({
    buttonText: "TP Gun [Lake]",
    enableMethod: () => { tpLakeEnabled = true; tpMoonEnabled = false; tpSewersEnabled = false; tpSpawnEnabled = false; tpWaterTowerEnabled = false; tpSkyboxEnabled = false; tpVoidEnabled = false; },
    disableMethod: () => { tpLakeEnabled = false; },
    method: () => {
        if (!tpLakeEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([-213.170, 56.764, -15.242]);
                sendNotification("Teleported to Lake!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to the Lake."
}),

new ButtonInfo({
    buttonText: "TP Gun [Moon]",
    enableMethod: () => { tpMoonEnabled = true; tpLakeEnabled = false; tpSewersEnabled = false; tpSpawnEnabled = false; tpWaterTowerEnabled = false; tpSkyboxEnabled = false; tpVoidEnabled = false; },
    disableMethod: () => { tpMoonEnabled = false; },
    method: () => {
        if (!tpMoonEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([1021.538, 980.105, 1054.145]);
                sendNotification("Teleported to Moon!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to the Moon."
}),

new ButtonInfo({
    buttonText: "TP Gun [Sewers]",
    enableMethod: () => { tpSewersEnabled = true; tpLakeEnabled = false; tpMoonEnabled = false; tpSpawnEnabled = false; tpWaterTowerEnabled = false; tpSkyboxEnabled = false; tpVoidEnabled = false; },
    disableMethod: () => { tpSewersEnabled = false; },
    method: () => {
        if (!tpSewersEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([88.541, -103.024, 140.867]);
                sendNotification("Teleported to Sewers!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to the Sewers."
}),

new ButtonInfo({
    buttonText: "TP Gun [Spawn]",
    enableMethod: () => { tpSpawnEnabled = true; tpLakeEnabled = false; tpMoonEnabled = false; tpSewersEnabled = false; tpWaterTowerEnabled = false; tpSkyboxEnabled = false; tpVoidEnabled = false; },
    disableMethod: () => { tpSpawnEnabled = false; },
    method: () => {
        if (!tpSpawnEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([-397.684, 2.135, -399.209]);
                sendNotification("Teleported to Spawn!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to Spawn."
}),

new ButtonInfo({
    buttonText: "TP Gun [Water Tower]",
    enableMethod: () => { tpWaterTowerEnabled = true; tpLakeEnabled = false; tpMoonEnabled = false; tpSewersEnabled = false; tpSpawnEnabled = false; tpSkyboxEnabled = false; tpVoidEnabled = false; },
    disableMethod: () => { tpWaterTowerEnabled = false; },
    method: () => {
        if (!tpWaterTowerEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([49.446, 50.186, -33.340]);
                sendNotification("Teleported to Water Tower!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to Water Tower."
}),

new ButtonInfo({
    buttonText: "TP Gun [Skybox]",
    enableMethod: () => { tpSkyboxEnabled = true; tpLakeEnabled = false; tpMoonEnabled = false; tpSewersEnabled = false; tpSpawnEnabled = false; tpWaterTowerEnabled = false; tpVoidEnabled = false; },
    disableMethod: () => { tpSkyboxEnabled = false; },
    method: () => {
        if (!tpSkyboxEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([0, 500, 0]);
                sendNotification("Teleported to Skybox!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to the Skybox."
}),

new ButtonInfo({
    buttonText: "TP Gun [Void]",
    enableMethod: () => { tpVoidEnabled = true; tpLakeEnabled = false; tpMoonEnabled = false; tpSewersEnabled = false; tpSpawnEnabled = false; tpWaterTowerEnabled = false; tpSkyboxEnabled = false; },
    disableMethod: () => { tpVoidEnabled = false; },
    method: () => {
        if (!tpVoidEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                closestPlayer.method("RPC_Teleport").invoke([0, -9999999, 0]);
                sendNotification("Teleported to Void!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to teleport them to the Void."
}),

new ButtonInfo({
    buttonText: "Color Gun",
    enableMethod: () => { colorGunEnabled = true; flingGunEnabled = false; kickGunEnabled = false; teleportGunEnabled = false; spazColorGunEnabled = false; prefabGunEnabled = false; spawnGunEnabled = false; telekinesisGunEnabled = false; },
    disableMethod: () => { colorGunEnabled = false; },
    method: () => {
        if (!colorGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                const randomHue = Math.random();
                closestPlayer.method("RPC_SetColorHSV").invoke(5.0, randomHue, 1.0, 1.0);
                sendNotification("Changed player color!", false);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Shoot a player to change their color to a random hue."
}),

new ButtonInfo({
    buttonText: "Spaz Color Gun",
    enableMethod: () => { spazColorGunEnabled = true; flingGunEnabled = false; kickGunEnabled = false; teleportGunEnabled = false; colorGunEnabled = false; prefabGunEnabled = false; spawnGunEnabled = false; telekinesisGunEnabled = false; },
    disableMethod: () => { spazColorGunEnabled = false; },
    method: () => {
        if (!spazColorGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            return;
        }
        const gunData = renderGun();
        if (!rightTrigger) return;
        if (!gunData.ray || gunData.ray.isNull()) return;
        
        try {
            const hitPoint = gunData.endPosition;
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            let closestPlayer = null;
            let closestDist = 5.0;
            
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                const pPos = getTransform(p).method("get_position").invoke();
                const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                if (dist < closestDist) {
                    closestDist = dist;
                    closestPlayer = p;
                }
            }
            
            if (closestPlayer && !closestPlayer.isNull()) {
                const randomHue = Math.random();
                closestPlayer.method("RPC_SetColorHSV").invoke(0.2, randomHue, 1.0, 1.0);
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Hold trigger to continuously flash random colors on the player you're aiming at."
}),

new ButtonInfo({
    buttonText: "Telekinesis Gun",
    enableMethod: () => { telekinesisGunEnabled = true; flingGunEnabled = false; kickGunEnabled = false; teleportGunEnabled = false; colorGunEnabled = false; spazColorGunEnabled = false; prefabGunEnabled = false; spawnGunEnabled = false; },
    disableMethod: () => { telekinesisGunEnabled = false; telekinesisTarget = null; },
    method: () => {
        if (!telekinesisGunEnabled) return;
        if (!rightGrab) {
            if (GunPointer) GunPointer.method("SetActive").invoke(false);
            if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
            telekinesisTarget = null;
            return;
        }
        const gunData = renderGun();
        
        if (rightTrigger) {
            if (!telekinesisTarget || telekinesisTarget.isNull()) {
                try {
                    const hitPoint = gunData.endPosition;
                    const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                    let closestPlayer = null;
                    let closestDist = 5.0;
                    
                    for (let i = 0; i < allPlayers.length; i++) {
                        const p = allPlayers.get(i);
                        if (!p || p.isNull() || playerIsLocal(p)) continue;
                        const pPos = getTransform(p).method("get_position").invoke();
                        const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                        if (dist < closestDist) {
                            closestDist = dist;
                            closestPlayer = p;
                        }
                    }
                    
                    if (closestPlayer && !closestPlayer.isNull()) {
                        telekinesisTarget = closestPlayer;
                        sendNotification("Player grabbed!", false);
                    }
                } catch(e) {}
            }
            
            if (telekinesisTarget && !telekinesisTarget.isNull()) {
                try {
                    const hitPoint = gunData.endPosition;
                    telekinesisTarget.method("RPC_Teleport").invoke(hitPoint);
                } catch(e) {}
            }
        } else {
            telekinesisTarget = null;
        }
    },
    isTogglable: true,
    toolTip: "Shoot a player to grab them, then hold trigger and move laser to drag them anywhere."
}),
],

// ── [11] Whitelist ──────────────────────────────────────────────────────────
[
    new ButtonInfo({
        buttonText: "Back to Main",
        method: () => { currentCategory = 0; currentPage = 0; },
        isTogglable: false,
        toolTip: "Returns to main category."
    }),

    new ButtonInfo({
        buttonText: "Toggle Whitelist",
        enableMethod: () => { whitelistEnabled = true; sendNotification("Whitelist ON", false); },
        disableMethod: () => { whitelistEnabled = false; sendNotification("Whitelist OFF", false); },
        isTogglable: true,
        toolTip: "Enables or disables the whitelist system."
    }),

    new ButtonInfo({
        buttonText: "Clear Whitelist",
        method: () => { whitelist = []; sendNotification("Whitelist cleared!", false); },
        isTogglable: false,
        toolTip: "Removes all players from the whitelist."
    }),

    new ButtonInfo({
        buttonText: "List Whitelist",
        method: () => {
            if (whitelist.length === 0) { sendNotification("Whitelist is empty", false); return; }
            sendNotification("WL: " + whitelist.join(", "), false, 8);
        },
        isTogglable: false,
        toolTip: "Shows all whitelisted players."
    }),

    new ButtonInfo({
        buttonText: "WL Add Gun",
        enableMethod: () => { wlGunBuffEnabled = false; },
        disableMethod: () => { wlGunBuffEnabled = false; },
        method: () => {
            if (!rightGrab) {
                if (GunPointer) GunPointer.method("SetActive").invoke(false);
                if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
                return;
            }
            const gunData = renderGun();
            if (!rightTrigger) return;
            
            try {
                const hitPoint = gunData.endPosition;
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let closestPlayer = null;
                let closestDist = 5.0;
                
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (!p || p.isNull() || playerIsLocal(p)) continue;
                    const pPos = getTransform(p).method("get_position").invoke();
                    const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                    if (dist < closestDist) {
                        closestDist = dist;
                        closestPlayer = p;
                    }
                }
                
                if (closestPlayer && !closestPlayer.isNull()) {
                    addToWhitelist(closestPlayer);
                    sendNotification("Added to whitelist!", false);
                } else {
                    sendNotification("No player found", false);
                }
            } catch(e) {}
        },
        isTogglable: true,
        toolTip: "Shoot a player to add them to the whitelist."
    }),

    new ButtonInfo({
        buttonText: "WL Remove Gun",
        enableMethod: () => { wlGunBuffEnabled = false; },
        disableMethod: () => { wlGunBuffEnabled = false; },
        method: () => {
            if (!rightGrab) {
                if (GunPointer) GunPointer.method("SetActive").invoke(false);
                if (GunLine) GunLine.method("get_gameObject").invoke().method("SetActive").invoke(false);
                return;
            }
            const gunData = renderGun();
            if (!rightTrigger) return;
            
            try {
                const hitPoint = gunData.endPosition;
                const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
                let closestPlayer = null;
                let closestDist = 5.0;
                
                for (let i = 0; i < allPlayers.length; i++) {
                    const p = allPlayers.get(i);
                    if (!p || p.isNull() || playerIsLocal(p)) continue;
                    const pPos = getTransform(p).method("get_position").invoke();
                    const dist = Vector3.method("Distance").invoke(hitPoint, pPos) as number;
                    if (dist < closestDist) {
                        closestDist = dist;
                        closestPlayer = p;
                    }
                }
                
                if (closestPlayer && !closestPlayer.isNull()) {
                    removeFromWhitelist(closestPlayer);
                    sendNotification("Removed from whitelist!", false);
                } else {
                    sendNotification("No player found", false);
                }
            } catch(e) {}
        },
        isTogglable: true,
        toolTip: "Shoot a player to remove them from the whitelist."
    }),

new ButtonInfo({
    buttonText: "WL Fly (Press B)",
    enableMethod: () => { wlFlyEnabled = true; },
    disableMethod: () => { wlFlyEnabled = false; },
    method: () => {
        if (!wlFlyEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const forward = getTransform(p).method("get_forward").invoke();
                        p.method("RPC_AddForce").invoke([forward.field("x").value * 8.0, forward.field("y").value * 8.0 + 2.0, forward.field("z").value * 8.0]);
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to fly forward."
}),

new ButtonInfo({
    buttonText: "WL Rocket (Press B)",
    enableMethod: () => { wlRocketEnabled = true; },
    disableMethod: () => { wlRocketEnabled = false; },
    method: () => {
        if (!wlRocketEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const rocket = spawnNetworkPrefab("RPGRocket", pos, identityQuaternion);
                        if (rocket && !rocket.isNull()) {
                            const rb = rocket.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 30.0, forward.field("y").value * 30.0 + 1.0, forward.field("z").value * 30.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a rocket forward."
}),

new ButtonInfo({
    buttonText: "WL Flare (Press B)",
    enableMethod: () => { wlFlareEnabled = true; },
    disableMethod: () => { wlFlareEnabled = false; },
    method: () => {
        if (!wlFlareEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const flare = spawnNetworkPrefab("FlareGunProjectile", pos, identityQuaternion);
                        if (flare && !flare.isNull()) {
                            const rb = flare.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 25.0, forward.field("y").value * 25.0 + 1.0, forward.field("z").value * 25.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to shoot a flare forward."
}),

new ButtonInfo({
    buttonText: "WL Car (Press B)",
    enableMethod: () => { wlCarEnabled = true; },
    disableMethod: () => { wlCarEnabled = false; },
    method: () => {
        if (!wlCarEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const car = spawnNetworkPrefab("Vehicle_Buggy", pos, identityQuaternion);
                        if (car && !car.isNull()) {
                            const rb = car.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 25.0, forward.field("y").value * 25.0 + 1.0, forward.field("z").value * 25.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a car forward."
}),

new ButtonInfo({
    buttonText: "WL Crate (Press B)",
    enableMethod: () => { wlCrateEnabled = true; },
    disableMethod: () => { wlCrateEnabled = false; },
    method: () => {
        if (!wlCrateEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const crate = spawnItemAtPos("item_crate", pos, identityQuaternion);
                        if (crate && !crate.isNull()) {
                            const rb = crate.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 20.0, forward.field("y").value * 20.0 + 1.0, forward.field("z").value * 20.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a crate forward."
}),

new ButtonInfo({
    buttonText: "WL Suitcase (Press B)",
    enableMethod: () => { wlSuitcaseEnabled = true; },
    disableMethod: () => { wlSuitcaseEnabled = false; },
    method: () => {
        if (!wlSuitcaseEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const suitcase = spawnItemAtPos("item_pelican_case", pos, identityQuaternion);
                        if (suitcase && !suitcase.isNull()) {
                            const rb = suitcase.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 20.0, forward.field("y").value * 20.0 + 1.0, forward.field("z").value * 20.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a suitcase forward."
}),

new ButtonInfo({
    buttonText: "WL Bomb (Press B)",
    enableMethod: () => { wlBombEnabled = true; },
    disableMethod: () => { wlBombEnabled = false; },
    method: () => {
        if (!wlBombEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const bomb = spawnNetworkPrefab("BombController", pos, identityQuaternion);
                        if (bomb && !bomb.isNull()) {
                            const rb = bomb.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 20.0, forward.field("y").value * 20.0 + 1.0, forward.field("z").value * 20.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a bomb forward."
}),

new ButtonInfo({
    buttonText: "WL Egg (Press B)",
    enableMethod: () => { wlEggEnabled = true; },
    disableMethod: () => { wlEggEnabled = false; },
    method: () => {
        if (!wlEggEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const forward = getTransform(p).method("get_forward").invoke();
                        const egg = spawnNetworkPrefab("ExplosiveEgg", pos, identityQuaternion);
                        if (egg && !egg.isNull()) {
                            const rb = egg.method("GetComponent", 1).inflate(Rigidbody).invoke();
                            if (rb && !rb.isNull()) {
                                rb.method("set_velocity").invoke([forward.field("x").value * 25.0, forward.field("y").value * 25.0 + 1.0, forward.field("z").value * 25.0]);
                            }
                        }
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn an explosive egg forward."
}),

new ButtonInfo({
    buttonText: "WL Balloon (Press B)",
    enableMethod: () => { wlBalloonEnabled = true; },
    disableMethod: () => { wlBalloonEnabled = false; },
    method: () => {
        if (!wlBalloonEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        spawnNetworkPrefab("InflatedBalloon", pos, identityQuaternion);
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a balloon at their position."
}),

new ButtonInfo({
    buttonText: "WL Giveaway (Press B)",
    enableMethod: () => { wlGiveawayEnabled = true; },
    disableMethod: () => { wlGiveawayEnabled = false; },
    method: () => {
        if (!wlGiveawayEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const pos = getTransform(p).method("get_position").invoke();
                        const randomItem = itemIDs[Math.floor(Math.random() * itemIDs.length)];
                        spawnItemAtPos(randomItem, pos, identityQuaternion);
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to spawn a random item."
}),

new ButtonInfo({
    buttonText: "WL Spaz Rainbow (Press B)",
    enableMethod: () => { wlSpazRainbowEnabled = true; },
    disableMethod: () => { wlSpazRainbowEnabled = false; },
    method: () => {
        if (!wlSpazRainbowEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        const randomHue = Math.random();
                        p.method("RPC_SetColorHSV").invoke(5.0, randomHue, 1.0, 1.0);
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to flash a random color."
}),

new ButtonInfo({
    buttonText: "WL Disintegrate (Press B)",
    enableMethod: () => { wlDisintegrateEnabled = true; },
    disableMethod: () => { wlDisintegrateEnabled = false; },
    method: () => {
        if (!wlDisintegrateEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        p.method("RPC_Teleport").invoke([0, -9999999, 0]);
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to teleport to the void."
}),

new ButtonInfo({
    buttonText: "WL Speed Buff (Press B)",
    enableMethod: () => { wlGunBuffEnabled = true; },
    disableMethod: () => { wlGunBuffEnabled = false; },
    method: () => {
        if (!wlGunBuffEnabled) return;
        try {
            const allPlayers = Object.method("FindObjectsByType", 1).inflate(NetPlayer).invoke(0);
            for (let i = 0; i < allPlayers.length; i++) {
                const p = allPlayers.get(i);
                if (!p || p.isNull() || playerIsLocal(p)) continue;
                if (whitelistEnabled && !isPlayerWhitelisted(p)) continue;
                try {
                    const rightSecondary = p.method("get_secondaryButton").invoke();
                    if (rightSecondary === true) {
                        p.method("RPC_ApplyBuff").invoke(1);
                    }
                } catch(e) {}
            }
        } catch(e) {}
    },
    isTogglable: true,
    toolTip: "Whitelisted players press B to get a speed buff."
}),
],
];

    // ─── Button map ───────────────────────────────────────────────────────────

    let buttonMap: Map<string, ButtonInfo> = new Map();
    buttons.flat().forEach(button => { buttonMap.set(button.buttonText, button); });

    function getIndex(buttonText: string): ButtonInfo {
        return buttonMap.get(buttonText);
    }

    // ─── Hook: button press ───────────────────────────────────────────────────

    const ButtonActivation = GorillaReportButton.method("OnTriggerEnter");
    ButtonActivation.implementation = function (collider) {
        const rawName = this.method("get_name").invoke().toString();

        if (rawName.length > 1 && rawName[1] == "@") {
            if (collider.handle.equals(referenceCollider.handle)) {
                const goName = rawName.substring(2, rawName.length - 1);
                const _time = Time.method("get_time").invoke();

                if (_time > buttonClickDelay) {
                    buttonClickDelay = _time + 0.2;
                    const button = getIndex(goName);
                    playButtonSound();
                    if (button) {
                        if (button.isTogglable) {
                            button.enabled = !button.enabled;
                            reloadMenu();
                            if (button.enabled) {
                                if (button.toolTip && buttonNotifications)
                                    sendNotification("<color=grey>[</color><color=green>ON</color><color=grey>]</color> " + button.toolTip, false);
                                button.enableMethod?.();
                            } else {
                                if (button.toolTip && buttonNotifications)
                                    sendNotification("<color=grey>[</color><color=red>OFF</color><color=grey>]</color> " + button.toolTip, false);
                                button.disableMethod?.();
                            }
                        } else {
                            reloadMenu();
                            if (button.toolTip && buttonNotifications)
                                sendNotification("<color=grey>[</color><color=green>OK</color><color=grey>]</color> " + button.toolTip, false);
                            button.method?.();
                        }
                    }
                }
            }
            return;
        }
        return this.method("OnTriggerEnter").invoke(collider);
    };



    // ─── Hook: weapon mods (now flag-driven) ──────────────────────────────────
    {
        const InfJetpack = AssemblyCSharp.class("AnimalCompany.JetpackHandy").method("RPC_UseJetpack");
        InfJetpack.implementation = function () {
            this.method("RPC_UseJetpack").invoke();
            if (infAmmoJetpack) this.field("_isUsed").value = false;
        };

        const InfFlare = AssemblyCSharp.class("AnimalCompany.FlareGun").method("get_hasAmmo");
        InfFlare.implementation = function () {
            return infAmmoFlare ? true : this.method("get_hasAmmo").invoke();
        };

        const InfZipline = AssemblyCSharp.class("AnimalCompany.ZiplineGun").method("get_isLoaded");
        InfZipline.implementation = function () {
            return infAmmoZipline ? true : this.method("get_isLoaded").invoke();
        };

        const InfAmmoRevolver = AssemblyCSharp.class("AnimalCompany.Revolver").method("get_ammoLoaded");
        InfAmmoRevolver.implementation = function () {
            return infAmmoRevolver ? 159 : this.method("get_ammoLoaded").invoke();
        };

        const CockedRevolver = AssemblyCSharp.class("AnimalCompany.Revolver").method("get_isHammerCocked");
        CockedRevolver.implementation = function () {
            return infAmmoRevolver ? true : this.method("get_isHammerCocked").invoke();
        };

        const InfAmmoRevolverArena = AssemblyCSharp.class("AnimalCompany.AutoReloadGun").method("get__ammoLeft");
        InfAmmoRevolverArena.implementation = function () {
            return infAmmoArena ? 159 : this.method("get__ammoLeft").invoke();
        };

        const ShotgunInfAmmo = AssemblyCSharp.class("AnimalCompany.Shotgun").method("get__ammoLeft");
        ShotgunInfAmmo.implementation = function () {
            return infAmmoShotgun ? 159 : this.method("get__ammoLeft").invoke();
        };

        const RPGInfAmmo = AssemblyCSharp.class("AnimalCompany.RPG").method("get_loadedState");
        RPGInfAmmo.implementation = function () {
            return infAmmoRPG ? [1, 2] : this.method("get_loadedState").invoke();
        };
    }

    // ─── Input ────────────────────────────────────────────────────────────────

    function updateInput() {
        const leftDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(4);
        const rightDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(5);
        const outBool = Il2Cpp.alloc(1);

        leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primaryButton").value, outBool);
        leftPrimary = outBool.readU8() !== 0;
        leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("secondaryButton").value, outBool);
        leftSecondary = outBool.readU8() !== 0;
        leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("gripButton").value, outBool);
        leftGrab = outBool.readU8() !== 0;
        leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("triggerButton").value, outBool);
        leftTrigger = outBool.readU8() !== 0;
        leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primary2DAxisClick").value, outBool);
        leftStick = outBool.readU8() !== 0;

        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primaryButton").value, outBool);
        rightPrimary = outBool.readU8() !== 0;
        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("secondaryButton").value, outBool);
        rightSecondary = outBool.readU8() !== 0;
        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("triggerButton").value, outBool);
        rightTrigger = outBool.readU8() !== 0;
        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("gripButton").value, outBool);
        rightGrab = outBool.readU8() !== 0;
        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primary2DAxisClick").value, outBool);
        rightStick = outBool.readU8() !== 0;
    }

    // ─── Main loop ────────────────────────────────────────────────────────────

const LateUpdate = GTPlayer.method("OnLateUpdate");
let menuAnimTime: number = 0;

LateUpdate.implementation = function () {
    deltaTime = Time.method("get_deltaTime").invoke();
    time = Time.method("get_time").invoke();
    frameCount++;

    updateInput();

    updateOrbit();


    menuAnimTime += deltaTime;
    const pulse = (Math.sin(menuAnimTime * 2.5) * 0.5 + 0.5) * 0.12;
    bgColor = [0.35, 0.05, 0.05, 0.92];
    buttonColor = [0.45, 0.08, 0.08, 0.90];
    buttonPressedColor = [0.75, 0.12, 0.12, 0.95];
    textColor = [1.0, 0.85, 0.85, 1.0];
    
    if ((righthand && rightSecondary) || (!righthand && leftSecondary)) {
        if (currentNotification != "" && time > notifactionResetTime) reloadMenu();
        if (menu == null) { renderMenu(); } else { recenterMenu(); }
    } else {
        if (menu != null) { Destroy(menu); menu = null; }
    }

    if (menu == null) {
        if (reference != null) { Destroy(reference); reference = null; }
    } else {
        if (reference == null) renderReference();
    }

    buttons.flat()
        .filter(button => button.enabled)
        .forEach(button => {
            if (button.method) {
                try {
                    button.method();
                } catch (error) {
                    console.error(`Error in button '${button.buttonText}':`, error);
                }
            }
        });

    if (flyEnabled) updateFly();
    if (platformsEnabled) updatePlatforms();

    return LateUpdate.invoke();
};
    console.log(`
    Believes Skidded Menu ${version} loaded.
    Compiled ${new Date().toISOString()}
`);
}, "main");